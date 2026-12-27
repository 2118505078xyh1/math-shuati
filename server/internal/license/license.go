// Package license implements one-time card-key activation, device binding and
// Ed25519-signed license tokens. Only the standard library is used.
package license

import (
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"math/big"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

const (
	DefaultEdition = "v1"
	codeAlphabet   = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789" // 去掉易混淆的 I O 0 1
	codeLen        = 20
)

// APIError is an error with a machine-readable code and HTTP status.
type APIError struct {
	Code    string `json:"code"`
	Message string `json:"message"`
	HTTP    int    `json:"-"`
}

func (e *APIError) Error() string { return e.Message }

func apiErr(status int, code, msg string) *APIError {
	return &APIError{HTTP: status, Code: code, Message: msg}
}

// Card is stored by code hash; the plaintext code is never persisted.
type Card struct {
	ID          string `json:"id"`
	Hash        string `json:"hash"`
	Edition     string `json:"edition"`
	Note        string `json:"note,omitempty"`
	Status      string `json:"status"` // unused | used | revoked
	DeviceID    string `json:"device_id,omitempty"`
	ActivatedAt int64  `json:"activated_at,omitempty"`
	CreatedAt   int64  `json:"created_at"`
	RevokedAt   int64  `json:"revoked_at,omitempty"`
	RebindCount int    `json:"rebind_count,omitempty"`
	LastIP      string `json:"last_ip,omitempty"`
}

// GeneratedCard is returned once at generation time with the plaintext code.
type GeneratedCard struct {
	Code string `json:"code"`
	Card Card   `json:"card"`
}

// Claims is the payload signed into a license token.
type Claims struct {
	V        int    `json:"v"`
	CardID   string `json:"card_id"`
	DeviceID string `json:"device_id"`
	Edition  string `json:"edition"`
	IssuedAt int64  `json:"issued_at"`
	Exp      int64  `json:"exp"` // 0 = never expires (perpetual for this edition)
}

// Activation is returned to the client after successful activation.
type Activation struct {
	Token       string `json:"token"`
	Edition     string `json:"edition"`
	CardID      string `json:"card_id"`
	DeviceID    string `json:"device_id"`
	ActivatedAt int64  `json:"activated_at"`
}

type storeData struct {
	Version int              `json:"version"`
	Cards   map[string]*Card `json:"cards"`
}

// Store persists cards and keys in a data directory.
type Store struct {
	dir string
	mu  sync.Mutex
}

// NewStore creates the data directory if needed.
func NewStore(dir string) (*Store, error) {
	if dir == "" {
		dir = "data"
	}
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return nil, err
	}
	return &Store{dir: dir}, nil
}

func (s *Store) cardsPath() string  { return filepath.Join(s.dir, "cards.json") }
func (s *Store) keyPath() string    { return filepath.Join(s.dir, "private.key") }
func (s *Store) eventsPath() string { return filepath.Join(s.dir, "events.jsonl") }

// EnsureKeys loads the Ed25519 private key or creates one on first run.
// It returns the base64-encoded public key.
func (s *Store) EnsureKeys() (string, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.ensureKeysLocked()
}

func (s *Store) ensureKeysLocked() (string, error) {
	if raw, err := os.ReadFile(s.keyPath()); err == nil {
		priv, err := base64.StdEncoding.DecodeString(strings.TrimSpace(string(raw)))
		if err != nil || len(priv) != ed25519.PrivateKeySize {
			return "", errors.New("private.key 损坏：请恢复备份或重新生成密钥（旧授权将失效）")
		}
		pub := ed25519.PrivateKey(priv).Public().(ed25519.PublicKey)
		return base64.StdEncoding.EncodeToString(pub), nil
	}
	pub, priv, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		return "", err
	}
	if err := writeFileAtomic(s.keyPath(), []byte(base64.StdEncoding.EncodeToString(priv)+"\n"), 0o600); err != nil {
		return "", err
	}
	return base64.StdEncoding.EncodeToString(pub), nil
}

func (s *Store) privateKeyLocked() (ed25519.PrivateKey, error) {
	raw, err := os.ReadFile(s.keyPath())
	if err != nil {
		return nil, err
	}
	priv, err := base64.StdEncoding.DecodeString(strings.TrimSpace(string(raw)))
	if err != nil || len(priv) != ed25519.PrivateKeySize {
		return nil, errors.New("private.key 损坏")
	}
	return ed25519.PrivateKey(priv), nil
}

// PublicKey returns the base64 public key, creating keys if needed.
func (s *Store) PublicKey() (string, error) {
	return s.EnsureKeys()
}

func (s *Store) loadLocked() (*storeData, error) {
	raw, err := os.ReadFile(s.cardsPath())
	if err != nil {
		if os.IsNotExist(err) {
			return &storeData{Version: 1, Cards: map[string]*Card{}}, nil
		}
		return nil, err
	}
	var d storeData
	if err := json.Unmarshal(raw, &d); err != nil {
		return nil, fmt.Errorf("cards.json 解析失败: %w", err)
	}
	if d.Cards == nil {
		d.Cards = map[string]*Card{}
	}
	d.Version = 1
	return &d, nil
}

func (s *Store) saveLocked(d *storeData) error {
	raw, err := json.MarshalIndent(d, "", "  ")
	if err != nil {
		return err
	}
	return writeFileAtomic(s.cardsPath(), append(raw, '\n'), 0o600)
}

func writeFileAtomic(path string, data []byte, mode os.FileMode) error {
	tmp, err := os.CreateTemp(filepath.Dir(path), ".tmp-*")
	if err != nil {
		return err
	}
	name := tmp.Name()
	if _, err := tmp.Write(data); err != nil {
		tmp.Close()
		os.Remove(name)
		return err
	}
	if err := tmp.Chmod(mode); err != nil {
		// Windows may not support chmod; ignore permission errors there.
		_ = err
	}
	if err := tmp.Close(); err != nil {
		os.Remove(name)
		return err
	}
	if err := os.Rename(name, path); err != nil {
		os.Remove(name)
		return err
	}
	return nil
}

// NormalizeCode strips separators/spaces and upper-cases the code.
func NormalizeCode(code string) string {
	var b strings.Builder
	for _, r := range strings.ToUpper(strings.TrimSpace(code)) {
		if (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') {
			b.WriteRune(r)
		}
	}
	return b.String()
}

// HashCode returns the sha256 hex of the normalized code.
func HashCode(code string) string {
	sum := sha256.Sum256([]byte(NormalizeCode(code)))
	return hex.EncodeToString(sum[:])
}

func randomString(alphabet string, n int) (string, error) {
	out := make([]byte, n)
	max := big.NewInt(int64(len(alphabet)))
	for i := 0; i < n; i++ {
		v, err := rand.Int(rand.Reader, max)
		if err != nil {
			return "", err
		}
		out[i] = alphabet[v.Int64()]
	}
	return string(out), nil
}

func formatCode(raw string) string {
	var parts []string
	for i := 0; i < len(raw); i += 4 {
		end := i + 4
		if end > len(raw) {
			end = len(raw)
		}
		parts = append(parts, raw[i:end])
	}
	return strings.Join(parts, "-")
}

func randomHex(nBytes int) (string, error) {
	b := make([]byte, nBytes)
	if _, err := rand.Read(b); err != nil {
		return "", err
	}
	return hex.EncodeToString(b), nil
}

// Generate creates n new one-time cards and returns their plaintext codes.
func (s *Store) Generate(n int, edition, note string) ([]GeneratedCard, error) {
	if n <= 0 || n > 10000 {
		return nil, apiErr(400, "bad_count", "生成数量需在 1~10000 之间")
	}
	if edition == "" {
		edition = DefaultEdition
	}
	if !strings.HasPrefix(edition, "v") {
		return nil, apiErr(400, "bad_edition", "edition 格式应类似 v1")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	d, err := s.loadLocked()
	if err != nil {
		return nil, err
	}
	out := make([]GeneratedCard, 0, n)
	now := time.Now().Unix()
	for i := 0; i < n; i++ {
		raw, err := randomString(codeAlphabet, codeLen)
		if err != nil {
			return nil, err
		}
		hash := HashCode(raw)
		if _, exists := d.Cards[hash]; exists {
			i--
			continue
		}
		id, err := randomHex(4)
		if err != nil {
			return nil, err
		}
		c := &Card{
			ID:        id,
			Hash:      hash,
			Edition:   edition,
			Note:      note,
			Status:    "unused",
			CreatedAt: now,
		}
		d.Cards[hash] = c
		out = append(out, GeneratedCard{Code: formatCode(raw), Card: *c})
	}
	if err := s.saveLocked(d); err != nil {
		return nil, err
	}
	return out, nil
}

// List returns all cards sorted by creation time then ID.
func (s *Store) List() ([]*Card, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	d, err := s.loadLocked()
	if err != nil {
		return nil, err
	}
	out := make([]*Card, 0, len(d.Cards))
	for _, c := range d.Cards {
		cc := *c
		out = append(out, &cc)
	}
	sort.Slice(out, func(i, j int) bool {
		if out[i].CreatedAt != out[j].CreatedAt {
			return out[i].CreatedAt < out[j].CreatedAt
		}
		return out[i].ID < out[j].ID
	})
	return out, nil
}

// findLocked locates a card by full code or by card ID.
func findLocked(d *storeData, codeOrID string) *Card {
	if c, ok := d.Cards[HashCode(codeOrID)]; ok {
		return c
	}
	for _, c := range d.Cards {
		if c.ID == strings.TrimSpace(codeOrID) {
			return c
		}
	}
	return nil
}

// Get returns a card by code or ID.
func (s *Store) Get(codeOrID string) (*Card, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	d, err := s.loadLocked()
	if err != nil {
		return nil, err
	}
	c := findLocked(d, codeOrID)
	if c == nil {
		return nil, apiErr(404, "not_found", "卡密不存在")
	}
	cc := *c
	return &cc, nil
}

// Unbind clears the device binding so the card can be activated on a new device.
func (s *Store) Unbind(codeOrID string) (*Card, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	d, err := s.loadLocked()
	if err != nil {
		return nil, err
	}
	c := findLocked(d, codeOrID)
	if c == nil {
		return nil, apiErr(404, "not_found", "卡密不存在")
	}
	if c.Status == "revoked" {
		return nil, apiErr(409, "revoked", "该卡密已停用，不能解绑")
	}
	c.Status = "unused"
	c.DeviceID = ""
	c.ActivatedAt = 0
	c.RebindCount++
	if err := s.saveLocked(d); err != nil {
		return nil, err
	}
	s.logEvent(map[string]any{"event": "unbind", "card_id": c.ID})
	cc := *c
	return &cc, nil
}

// Revoke permanently disables a card.
func (s *Store) Revoke(codeOrID string) (*Card, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	d, err := s.loadLocked()
	if err != nil {
		return nil, err
	}
	c := findLocked(d, codeOrID)
	if c == nil {
		return nil, apiErr(404, "not_found", "卡密不存在")
	}
	c.Status = "revoked"
	c.RevokedAt = time.Now().Unix()
	if err := s.saveLocked(d); err != nil {
		return nil, err
	}
	s.logEvent(map[string]any{"event": "revoke", "card_id": c.ID})
	cc := *c
	return &cc, nil
}

func editionMajor(edition string) string {
	return strings.TrimPrefix(strings.ToLower(strings.TrimSpace(edition)), "v")
}

func versionMajor(v string) string {
	v = strings.TrimSpace(strings.TrimPrefix(strings.ToLower(v), "v"))
	if i := strings.IndexAny(v, ".-+ "); i >= 0 {
		v = v[:i]
	}
	return v
}

func checkEdition(edition, appVersion string) error {
	if strings.TrimSpace(appVersion) == "" {
		return apiErr(400, "missing_app_version", "缺少 app_version")
	}
	want := editionMajor(edition)
	got := versionMajor(appVersion)
	if want != got {
		return apiErr(400, "edition_mismatch", fmt.Sprintf("该卡密适用于 %s 版本，当前 App 版本为 %s", edition, appVersion))
	}
	return nil
}

// Activate binds a one-time code to deviceID and returns a signed token.
func (s *Store) Activate(code, deviceID, appVersion, ip string) (*Activation, error) {
	code = NormalizeCode(code)
	deviceID = strings.TrimSpace(deviceID)
	if code == "" {
		return nil, apiErr(400, "missing_code", "请输入卡密")
	}
	if len(deviceID) < 8 || len(deviceID) > 128 {
		return nil, apiErr(400, "bad_device_id", "设备标识无效")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	d, err := s.loadLocked()
	if err != nil {
		return nil, err
	}
	c := findLocked(d, code)
	if c == nil {
		return nil, apiErr(404, "invalid_code", "卡密不存在，请检查是否输入正确")
	}
	if c.Status == "revoked" {
		return nil, apiErr(403, "revoked", "该卡密已被停用")
	}
	if err := checkEdition(c.Edition, appVersion); err != nil {
		return nil, err
	}
	now := time.Now().Unix()
	if c.Status == "used" {
		if c.DeviceID != deviceID {
			return nil, apiErr(409, "already_bound", "该卡密已绑定其他设备；如更换设备请联系卖家解绑")
		}
		// Same device: idempotent re-activation (e.g. after clearing app storage).
		c.LastIP = ip
		_ = s.saveLocked(d)
	} else {
		c.Status = "used"
		c.DeviceID = deviceID
		c.ActivatedAt = now
		c.LastIP = ip
		if err := s.saveLocked(d); err != nil {
			return nil, err
		}
		s.logEvent(map[string]any{"event": "activate", "card_id": c.ID, "device_id": deviceID, "ip": ip})
	}
	token, err := s.signTokenLocked(Claims{
		V: 1, CardID: c.ID, DeviceID: c.DeviceID, Edition: c.Edition, IssuedAt: now, Exp: 0,
	})
	if err != nil {
		return nil, err
	}
	return &Activation{
		Token: token, Edition: c.Edition, CardID: c.ID,
		DeviceID: c.DeviceID, ActivatedAt: c.ActivatedAt,
	}, nil
}

// Verify checks a token online (signature, device, revocation, edition).
func (s *Store) Verify(token, deviceID, appVersion string) (*Claims, error) {
	claims, err := s.parseToken(token)
	if err != nil {
		return nil, apiErr(401, "invalid_token", "授权凭证无效，请重新激活")
	}
	deviceID = strings.TrimSpace(deviceID)
	if claims.DeviceID != deviceID {
		return nil, apiErr(403, "device_mismatch", "授权凭证与本机设备不匹配")
	}
	if err := checkEdition(claims.Edition, appVersion); err != nil {
		return nil, err
	}
	if claims.Exp > 0 && time.Now().Unix() > claims.Exp {
		return nil, apiErr(401, "expired", "授权已过期，请重新激活")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	d, err := s.loadLocked()
	if err != nil {
		return nil, err
	}
	var card *Card
	for _, c := range d.Cards {
		if c.ID == claims.CardID {
			card = c
			break
		}
	}
	if card == nil {
		return nil, apiErr(403, "revoked", "授权记录不存在")
	}
	if card.Status == "revoked" {
		return nil, apiErr(403, "revoked", "该卡密已被停用")
	}
	if card.Status != "used" || card.DeviceID != deviceID {
		return nil, apiErr(403, "device_mismatch", "该授权已解绑或绑定到其他设备")
	}
	return claims, nil
}

func (s *Store) signTokenLocked(claims Claims) (string, error) {
	priv, err := s.privateKeyLocked()
	if err != nil {
		return "", err
	}
	payload, err := json.Marshal(claims)
	if err != nil {
		return "", err
	}
	payloadB64 := base64.RawURLEncoding.EncodeToString(payload)
	sig := ed25519.Sign(priv, []byte(payloadB64))
	return payloadB64 + "." + base64.RawURLEncoding.EncodeToString(sig), nil
}

func (s *Store) parseToken(token string) (*Claims, error) {
	token = strings.TrimSpace(token)
	parts := strings.Split(token, ".")
	if len(parts) != 2 {
		return nil, errors.New("bad token format")
	}
	sig, err := base64.RawURLEncoding.DecodeString(parts[1])
	if err != nil || len(sig) != ed25519.SignatureSize {
		return nil, errors.New("bad signature encoding")
	}
	pubStr, err := s.ensureKeysLocked()
	if err != nil {
		return nil, err
	}
	pub, err := base64.StdEncoding.DecodeString(pubStr)
	if err != nil {
		return nil, err
	}
	if !ed25519.Verify(ed25519.PublicKey(pub), []byte(parts[0]), sig) {
		return nil, errors.New("bad signature")
	}
	payload, err := base64.RawURLEncoding.DecodeString(parts[0])
	if err != nil {
		return nil, err
	}
	var c Claims
	if err := json.Unmarshal(payload, &c); err != nil {
		return nil, err
	}
	if c.V != 1 || c.CardID == "" || c.DeviceID == "" || c.Edition == "" {
		return nil, errors.New("bad claims")
	}
	return &c, nil
}

// LogEvent appends a JSON line to events.jsonl (best-effort).
func (s *Store) LogEvent(event map[string]any) {
	s.logEvent(event)
}

func (s *Store) logEvent(event map[string]any) {
	event["time"] = time.Now().Format(time.RFC3339)
	raw, err := json.Marshal(event)
	if err != nil {
		return
	}
	f, err := os.OpenFile(s.eventsPath(), os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o600)
	if err != nil {
		return
	}
	defer f.Close()
	_, _ = f.Write(append(raw, '\n'))
}

// MaskCode returns a masked display form like ABCD-****-****-WXYZ.
func MaskCode(code string) string {
	c := NormalizeCode(code)
	if len(c) < 8 {
		return "****"
	}
	return c[:4] + "-****-****-" + c[len(c)-4:]
}
