// Command server runs the card-key activation / license verification API.
package main

import (
	"encoding/json"
	"errors"
	"flag"
	"log"
	"net"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"

	"math-shuati/server/internal/license"
)

type server struct {
	store *license.Store
	rl    *rateLimiter
}

type rateLimiter struct {
	mu      sync.Mutex
	window  time.Duration
	limit   int
	entries map[string]*rlEntry
}

type rlEntry struct {
	start time.Time
	count int
}

func newRateLimiter(limit int, window time.Duration) *rateLimiter {
	return &rateLimiter{limit: limit, window: window, entries: map[string]*rlEntry{}}
}

func (r *rateLimiter) allow(key string) bool {
	r.mu.Lock()
	defer r.mu.Unlock()
	now := time.Now()
	if len(r.entries) > 5000 {
		for k, e := range r.entries {
			if now.Sub(e.start) > r.window {
				delete(r.entries, k)
			}
		}
	}
	e := r.entries[key]
	if e == nil || now.Sub(e.start) > r.window {
		r.entries[key] = &rlEntry{start: now, count: 1}
		return true
	}
	if e.count >= r.limit {
		return false
	}
	e.count++
	return true
}

func clientIP(r *http.Request) string {
	if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
		parts := strings.Split(xff, ",")
		return strings.TrimSpace(parts[0])
	}
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return host
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeErr(w http.ResponseWriter, err error) {
	var ae *license.APIError
	if errors.As(err, &ae) {
		writeJSON(w, ae.HTTP, map[string]any{"ok": false, "code": ae.Code, "message": ae.Message})
		return
	}
	log.Printf("internal error: %v", err)
	writeJSON(w, http.StatusInternalServerError, map[string]any{"ok": false, "code": "internal_error", "message": "服务器内部错误，请稍后重试"})
}

func withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		w.Header().Set("Access-Control-Max-Age", "86400")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func decodeBody(w http.ResponseWriter, r *http.Request, dst any) error {
	if r.Method != http.MethodPost {
		return &license.APIError{HTTP: http.StatusMethodNotAllowed, Code: "method_not_allowed", Message: "仅支持 POST"}
	}
	r.Body = http.MaxBytesReader(w, r.Body, 64<<10)
	dec := json.NewDecoder(r.Body)
	if err := dec.Decode(dst); err != nil {
		return &license.APIError{HTTP: http.StatusBadRequest, Code: "bad_json", Message: "请求体不是合法 JSON"}
	}
	return nil
}

func (s *server) handleHealth(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{"ok": true, "service": "math-shuati-license"})
}

func (s *server) handlePublicKey(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeErr(w, &license.APIError{HTTP: http.StatusMethodNotAllowed, Code: "method_not_allowed", Message: "仅支持 GET"})
		return
	}
	pub, err := s.store.PublicKey()
	if err != nil {
		writeErr(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"ok": true, "public_key": pub, "default_edition": license.DefaultEdition})
}

type activateReq struct {
	Code       string `json:"code"`
	DeviceID   string `json:"device_id"`
	AppVersion string `json:"app_version"`
}

func (s *server) handleActivate(w http.ResponseWriter, r *http.Request) {
	if !s.rl.allow("activate:" + clientIP(r)) {
		writeJSON(w, http.StatusTooManyRequests, map[string]any{"ok": false, "code": "rate_limited", "message": "操作过于频繁，请稍后再试"})
		return
	}
	var req activateReq
	if err := decodeBody(w, r, &req); err != nil {
		writeErr(w, err)
		return
	}
	act, err := s.store.Activate(req.Code, req.DeviceID, req.AppVersion, clientIP(r))
	if err != nil {
		var ae *license.APIError
		if errors.As(err, &ae) {
			s.store.LogEvent(map[string]any{"event": "activate_failed", "code": ae.Code, "device_id": req.DeviceID, "ip": clientIP(r)})
		}
		writeErr(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"ok": true, "token": act.Token, "edition": act.Edition,
		"card_id": act.CardID, "device_id": act.DeviceID, "activated_at": act.ActivatedAt,
	})
}

type verifyReq struct {
	Token      string `json:"token"`
	DeviceID   string `json:"device_id"`
	AppVersion string `json:"app_version"`
}

func (s *server) handleVerify(w http.ResponseWriter, r *http.Request) {
	if !s.rl.allow("verify:" + clientIP(r)) {
		writeJSON(w, http.StatusTooManyRequests, map[string]any{"ok": false, "code": "rate_limited", "message": "操作过于频繁，请稍后再试"})
		return
	}
	var req verifyReq
	if err := decodeBody(w, r, &req); err != nil {
		writeErr(w, err)
		return
	}
	claims, err := s.store.Verify(req.Token, req.DeviceID, req.AppVersion)
	if err != nil {
		writeErr(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"ok": true, "valid": true, "edition": claims.Edition,
		"card_id": claims.CardID, "issued_at": claims.IssuedAt, "exp": claims.Exp,
	})
}

func main() {
	addr := flag.String("addr", envOr("ADDR", ":8787"), "listen address")
	dataDir := flag.String("data", envOr("LICENSE_DATA_DIR", "data"), "data directory")
	flag.Parse()

	store, err := license.NewStore(*dataDir)
	if err != nil {
		log.Fatalf("init store: %v", err)
	}
	pub, err := store.EnsureKeys()
	if err != nil {
		log.Fatalf("init keys: %v", err)
	}
	log.Printf("license server listening on %s (data=%s)", *addr, *dataDir)
	log.Printf("public key: %s", pub)

	s := &server{store: store, rl: newRateLimiter(60, time.Minute)}
	mux := http.NewServeMux()
	mux.HandleFunc("/healthz", s.handleHealth)
	mux.HandleFunc("/api/public-key", s.handlePublicKey)
	mux.HandleFunc("/api/activate", s.handleActivate)
	mux.HandleFunc("/api/verify", s.handleVerify)

	httpServer := &http.Server{
		Addr:              *addr,
		Handler:           withCORS(mux),
		ReadHeaderTimeout: 10 * time.Second,
		ReadTimeout:       15 * time.Second,
		WriteTimeout:      15 * time.Second,
	}
	log.Fatal(httpServer.ListenAndServe())
}

func envOr(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
