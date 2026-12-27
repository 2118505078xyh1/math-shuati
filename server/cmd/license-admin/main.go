// Command license-admin manages card keys and signing keys offline.
//
// Usage:
//
//	license-admin [-data DIR] init
//	license-admin [-data DIR] generate -n 20 -edition v1 -note "第一批" -out cards.csv
//	license-admin [-data DIR] list
//	license-admin [-data DIR] stats
//	license-admin [-data DIR] unbind -code XXXX-XXXX-XXXX-XXXX
//	license-admin [-data DIR] revoke -code XXXX-XXXX-XXXX-XXXX
package main

import (
	"encoding/csv"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"text/tabwriter"
	"time"

	"math-shuati/server/internal/license"
)

func main() {
	dataDir := os.Getenv("LICENSE_DATA_DIR")
	if dataDir == "" {
		dataDir = "data"
	}
	args := os.Args[1:]
	// global flag before subcommand
	for len(args) > 0 && (args[0] == "-data" || args[0] == "--data") {
		if len(args) < 2 {
			fatalf("missing value for -data")
		}
		dataDir = args[1]
		args = args[2:]
	}
	if len(args) == 0 {
		usage()
		os.Exit(2)
	}
	cmd := args[0]
	rest := args[1:]
	store, err := license.NewStore(dataDir)
	if err != nil {
		fatalf("init store: %v", err)
	}
	switch cmd {
	case "init":
		cmdInit(store)
	case "generate", "gen":
		cmdGenerate(store, rest)
	case "list", "ls":
		cmdList(store)
	case "stats":
		cmdStats(store)
	case "get":
		cmdGet(store, rest)
	case "unbind":
		cmdAction(store, "unbind", rest)
	case "revoke":
		cmdAction(store, "revoke", rest)
	case "-h", "--help", "help":
		usage()
	default:
		fmt.Fprintf(os.Stderr, "unknown command: %s\n", cmd)
		usage()
		os.Exit(2)
	}
}

func usage() {
	fmt.Fprintf(os.Stderr, `用法:
  license-admin [-data DIR] init
  license-admin [-data DIR] generate -n 20 -edition v1 -note "第一批" -out cards.csv
  license-admin [-data DIR] list
  license-admin [-data DIR] stats
  license-admin [-data DIR] get    -code XXXX-XXXX-XXXX-XXXX
  license-admin [-data DIR] unbind -code XXXX-XXXX-XXXX-XXXX
  license-admin [-data DIR] revoke -code XXXX-XXXX-XXXX-XXXX
环境变量: LICENSE_DATA_DIR (默认 data)
`)
}

func fatalf(format string, a ...any) {
	fmt.Fprintf(os.Stderr, "错误: "+format+"\n", a...)
	os.Exit(1)
}

func cmdInit(store *license.Store) {
	pub, err := store.EnsureKeys()
	if err != nil {
		fatalf("%v", err)
	}
	fmt.Println("签名密钥已就绪（data/private.key 请务必备份，不要提交到 git）")
	fmt.Println("公钥（填入 license-config.js 的 publicKey）：")
	fmt.Println(pub)
}

func cmdGenerate(store *license.Store, args []string) {
	fs := flag.NewFlagSet("generate", flag.ExitOnError)
	n := fs.Int("n", 10, "生成数量")
	edition := fs.String("edition", "v1", "适用版本，如 v1")
	note := fs.String("note", "", "备注，如订单号/批次")
	out := fs.String("out", "", "输出 CSV 路径（留空则只打印）")
	_ = fs.Parse(args)
	cards, err := store.Generate(*n, *edition, *note)
	if err != nil {
		fatalf("%v", err)
	}
	fmt.Printf("已生成 %d 张卡密（%s）：\n\n", len(cards), *edition)
	for _, g := range cards {
		fmt.Printf("  %s   id=%s\n", g.Code, g.Card.ID)
	}
	if *out != "" {
		f, err := os.Create(*out)
		if err != nil {
			fatalf("create csv: %v", err)
		}
		defer f.Close()
		_, _ = f.WriteString("\ufeff") // UTF-8 BOM for Excel
		w := csv.NewWriter(f)
		_ = w.Write([]string{"code", "id", "edition", "note", "created_at"})
		for _, g := range cards {
			_ = w.Write([]string{g.Code, g.Card.ID, g.Card.Edition, g.Card.Note, time.Unix(g.Card.CreatedAt, 0).Format("2006-01-02 15:04:05")})
		}
		w.Flush()
		if err := w.Error(); err != nil {
			fatalf("write csv: %v", err)
		}
		abs, _ := filepath.Abs(*out)
		fmt.Printf("\nCSV 已写入: %s（请妥善保存，卡密明文只显示这一次）\n", abs)
	}
}

func cmdList(store *license.Store) {
	cards, err := store.List()
	if err != nil {
		fatalf("%v", err)
	}
	tw := tabwriter.NewWriter(os.Stdout, 0, 2, 2, ' ', 0)
	fmt.Fprintln(tw, "ID\t版本\t状态\t绑定设备\t激活时间\t解绑次数\t备注")
	for _, c := range cards {
		dev := "-"
		if c.DeviceID != "" {
			dev = c.DeviceID
			if len(dev) > 12 {
				dev = dev[:12] + "…"
			}
		}
		act := "-"
		if c.ActivatedAt > 0 {
			act = time.Unix(c.ActivatedAt, 0).Format("2006-01-02 15:04")
		}
		fmt.Fprintf(tw, "%s\t%s\t%s\t%s\t%s\t%d\t%s\n", c.ID, c.Edition, c.Status, dev, act, c.RebindCount, c.Note)
	}
	_ = tw.Flush()
	fmt.Printf("\n共 %d 张\n", len(cards))
}

func cmdStats(store *license.Store) {
	cards, err := store.List()
	if err != nil {
		fatalf("%v", err)
	}
	byStatus := map[string]int{}
	byEdition := map[string]int{}
	for _, c := range cards {
		byStatus[c.Status]++
		byEdition[c.Edition]++
	}
	fmt.Printf("总数: %d\n", len(cards))
	keys := make([]string, 0, len(byStatus))
	for k := range byStatus {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	for _, k := range keys {
		fmt.Printf("  %-8s %d\n", k, byStatus[k])
	}
	fmt.Println("按版本:")
	keys = keys[:0]
	for k := range byEdition {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	for _, k := range keys {
		fmt.Printf("  %-8s %d\n", k, byEdition[k])
	}
}

func cmdGet(store *license.Store, args []string) {
	fs := flag.NewFlagSet("get", flag.ExitOnError)
	code := fs.String("code", "", "卡密")
	id := fs.String("id", "", "卡密 ID")
	_ = fs.Parse(args)
	target := strings.TrimSpace(*code)
	if target == "" {
		target = strings.TrimSpace(*id)
	}
	if target == "" {
		fatalf("需要 -code 或 -id")
	}
	c, err := store.Get(target)
	if err != nil {
		fatalf("%v", err)
	}
	fmt.Printf("id: %s\nedition: %s\nstatus: %s\ndevice_id: %s\nactivated_at: %d\nrebind_count: %d\nnote: %s\n",
		c.ID, c.Edition, c.Status, c.DeviceID, c.ActivatedAt, c.RebindCount, c.Note)
}

func cmdAction(store *license.Store, action string, args []string) {
	fs := flag.NewFlagSet(action, flag.ExitOnError)
	code := fs.String("code", "", "卡密")
	id := fs.String("id", "", "卡密 ID")
	_ = fs.Parse(args)
	target := strings.TrimSpace(*code)
	if target == "" {
		target = strings.TrimSpace(*id)
	}
	if target == "" {
		fatalf("需要 -code 或 -id")
	}
	var c *license.Card
	var err error
	if action == "unbind" {
		c, err = store.Unbind(target)
	} else {
		c, err = store.Revoke(target)
	}
	if err != nil {
		fatalf("%v", err)
	}
	fmt.Printf("已%s: id=%s status=%s edition=%s\n", map[string]string{"unbind": "解绑", "revoke": "停用"}[action], c.ID, c.Status, c.Edition)
}
