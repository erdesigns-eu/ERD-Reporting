// Demo server for the Go SDK.
//
// It serves three pages, one per target (reports, labels, receipts). Each page
// embeds the report designer from /designer, so a visitor edits a template in
// the browser and renders it with the Go SDK in sdk/go. The SDK talks to the
// report-server container named by ERD_REPORT_URL.
//
// Routes:
//
//	GET  /, /reports, /labels, /receipts   the demo pages
//	GET  /assets/*                          demo stylesheet and page script
//	GET  /designer/*                        vendored designer v2.9.6 and fonts
//	GET  /api/examples/:kind                example templates with sample data
//	POST /api/render                        { template, data, format } -> bytes
package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"html"
	"io"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"

	reportclient "github.com/erdesigns-eu/erd-report-client-go"
)

const (
	maxBodyBytes     = 32 * 1024 * 1024
	defaultReportURL = "http://127.0.0.1:8080"
	language         = "Go"
	versionSlot      = `<span class="demo-badge" data-demo-versions></span>`
	languageSlot     = `<span data-demo-language></span>`
	serverVersionTTL = 10 * time.Second
)

var pages = map[string]string{
	"/":              "index.html",
	"/index.html":    "index.html",
	"/reports":       "reports.html",
	"/reports.html":  "reports.html",
	"/labels":        "labels.html",
	"/labels.html":   "labels.html",
	"/receipts":      "receipts.html",
	"/receipts.html": "receipts.html",
}

var mimeTypes = map[string]string{
	".html":  "text/html; charset=utf-8",
	".js":    "text/javascript; charset=utf-8",
	".mjs":   "text/javascript; charset=utf-8",
	".css":   "text/css; charset=utf-8",
	".json":  "application/json; charset=utf-8",
	".txt":   "text/plain; charset=utf-8",
	".png":   "image/png",
	".jpg":   "image/jpeg",
	".jpeg":  "image/jpeg",
	".gif":   "image/gif",
	".svg":   "image/svg+xml",
	".webp":  "image/webp",
	".ico":   "image/x-icon",
	".woff":  "font/woff",
	".woff2": "font/woff2",
	".ttf":   "font/ttf",
	".otf":   "font/otf",
}

var exampleKinds = map[string]bool{"reports": true, "labels": true, "receipts": true}

var slugPattern = regexp.MustCompile(`^[a-z0-9-]+$`)
var designerReleasePattern = regexp.MustCompile(`(?m)^release=designer-v(.+)$`)

// httpError is a request that fails before the demo server calls the SDK.
type httpError struct {
	status  int
	message string
}

func (e *httpError) Error() string { return e.message }

func newHTTPError(status int, message string) *httpError {
	return &httpError{status: status, message: message}
}

type demoServer struct {
	root      string
	publicDir string
	client    *reportclient.Client
	versions  *serverVersionReader
}

// repositoryRoot finds the repo root by walking up from the working folder.
func repositoryRoot() (string, error) {
	dir, err := os.Getwd()
	if err != nil {
		return "", err
	}
	for {
		if info, err := os.Stat(filepath.Join(dir, "designer", "PROVENANCE")); err == nil && !info.IsDir() {
			return dir, nil
		}
		parent := filepath.Dir(dir)
		if parent == dir {
			return "", errors.New("cannot find the repo root: designer/PROVENANCE is missing")
		}
		dir = parent
	}
}

func sendJSON(w http.ResponseWriter, r *http.Request, status int, body any) {
	payload, err := json.Marshal(body)
	if err != nil {
		payload = []byte(`{"error":"Internal error"}`)
		status = 500
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Content-Length", strconv.Itoa(len(payload)))
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	if r.Method != http.MethodHead {
		_, _ = w.Write(payload)
	}
}

func sendBytes(w http.ResponseWriter, r *http.Request, status int, headers map[string]string, body []byte) {
	for name, value := range headers {
		w.Header().Set(name, value)
	}
	w.WriteHeader(status)
	if r.Method != http.MethodHead && len(body) > 0 {
		_, _ = w.Write(body)
	}
}

func readJSONFile(path, root string) (any, error) {
	text, err := os.ReadFile(path)
	relative, relErr := filepath.Rel(root, path)
	if relErr != nil {
		relative = path
	}
	shown := filepath.ToSlash(relative)
	if err != nil {
		return nil, newHTTPError(500, "example file is missing: "+shown)
	}
	var value any
	if err := json.Unmarshal(text, &value); err != nil {
		return nil, newHTTPError(500, "example file is not valid JSON: "+shown)
	}
	return value, nil
}

// loadExamples reads one example folder and returns its entries with template and data inlined.
func loadExamples(kind, root string) ([]any, error) {
	dir := filepath.Join(root, "shared", "examples", kind)
	indexValue, err := readJSONFile(filepath.Join(dir, "index.json"), root)
	if err != nil {
		return nil, err
	}
	index, ok := indexValue.([]any)
	if !ok {
		return nil, newHTTPError(500, fmt.Sprintf("example index for %s is not an array", kind))
	}
	examples := make([]any, 0, len(index))
	for _, item := range index {
		entry, ok := item.(map[string]any)
		if !ok {
			return nil, newHTTPError(500, fmt.Sprintf("example index for %s has an entry without a valid slug", kind))
		}
		slug, ok := entry["slug"].(string)
		if !ok || !slugPattern.MatchString(slug) {
			return nil, newHTTPError(500, fmt.Sprintf("example index for %s has an entry without a valid slug", kind))
		}
		template, err := readJSONFile(filepath.Join(dir, slug+".json"), root)
		if err != nil {
			return nil, err
		}
		data, err := readJSONFile(filepath.Join(dir, slug+".data.json"), root)
		if err != nil {
			return nil, err
		}
		merged := make(map[string]any, len(entry)+2)
		for key, value := range entry {
			merged[key] = value
		}
		merged["template"] = template
		merged["data"] = data
		examples = append(examples, merged)
	}
	return examples, nil
}

// readDesignerVersion reads the designer version from designer/PROVENANCE
// (`release=designer-v2.9.6`).
func readDesignerVersion(root string) (string, error) {
	text, err := os.ReadFile(filepath.Join(root, "designer", "PROVENANCE"))
	if err != nil {
		return "", newHTTPError(500, "designer/PROVENANCE is missing")
	}
	match := designerReleasePattern.FindSubmatch(text)
	if match == nil || strings.TrimSpace(string(match[1])) == "" {
		return "", newHTTPError(500, "designer/PROVENANCE has no designer release line")
	}
	return strings.TrimSpace(string(match[1])), nil
}

// readSDKVersion reads the SDK version from sdk/go/VERSION.
func readSDKVersion(root string) (string, error) {
	text, err := os.ReadFile(filepath.Join(root, "sdk", "go", "VERSION"))
	if err != nil {
		return "", newHTTPError(500, "sdk/go/VERSION is missing")
	}
	version := strings.TrimSpace(string(text))
	if version == "" {
		return "", newHTTPError(500, "sdk/go/VERSION has no version")
	}
	return version, nil
}

// serverVersionReader reads the report server version from its health answer, with a short cache.
type serverVersionReader struct {
	client *reportclient.Client
	mu     sync.Mutex
	value  string
	at     time.Time
	cached bool
}

func (s *serverVersionReader) read() string {
	s.mu.Lock()
	if s.cached && time.Since(s.at) < serverVersionTTL {
		value := s.value
		s.mu.Unlock()
		return value
	}
	s.mu.Unlock()
	value := ""
	if health, err := s.client.Health(); err == nil {
		value = health.Version
	}
	s.mu.Lock()
	s.value = value
	s.at = time.Now()
	s.cached = true
	s.mu.Unlock()
	return value
}

// formatVersionBadge builds the badge text, e.g. `Designer v2.9.6 · SDK 1.3.0 · ERD-Report Server 1.3.0`.
func formatVersionBadge(designer, sdk, server string) string {
	serverPart := "ERD-Report Server ?"
	if server != "" {
		serverPart = "ERD-Report Server " + server
	}
	return fmt.Sprintf("Designer v%s · SDK %s · %s", designer, sdk, serverPart)
}

func (s *demoServer) versionBadge() (string, error) {
	designer, err := readDesignerVersion(s.root)
	if err != nil {
		return "", err
	}
	sdk, err := readSDKVersion(s.root)
	if err != nil {
		return "", err
	}
	return formatVersionBadge(designer, sdk, s.versions.read()), nil
}

func (s *demoServer) servePage(w http.ResponseWriter, r *http.Request, page string) error {
	content, err := os.ReadFile(filepath.Join(s.publicDir, page))
	if err != nil {
		return newHTTPError(404, "not found")
	}
	document := string(content)
	if !strings.Contains(document, versionSlot) {
		return newHTTPError(500, page+" has no version badge slot")
	}
	if !strings.Contains(document, languageSlot) {
		return newHTTPError(500, page+" has no language slot")
	}
	badge, err := s.versionBadge()
	if err != nil {
		return err
	}
	body := strings.Replace(document, versionSlot, `<span class="demo-badge">`+html.EscapeString(badge)+`</span>`, 1)
	body = strings.ReplaceAll(body, languageSlot, html.EscapeString(language))
	payload := []byte(body)
	sendBytes(w, r, 200, map[string]string{
		"Content-Type":   "text/html; charset=utf-8",
		"Content-Length": strconv.Itoa(len(payload)),
		"Cache-Control":  "no-store",
	}, payload)
	return nil
}

func (s *demoServer) serveStatic(w http.ResponseWriter, r *http.Request, rootDir, relative, cacheControl string) error {
	if strings.ContainsRune(relative, '\x00') {
		return newHTTPError(400, "invalid path")
	}
	root, err := filepath.Abs(rootDir)
	if err != nil {
		return newHTTPError(500, "cannot resolve the served folder")
	}
	target := filepath.Clean(filepath.Join(root, filepath.FromSlash(relative)))
	if target != root && !strings.HasPrefix(target, root+string(os.PathSeparator)) {
		return newHTTPError(403, "path is outside the served folder")
	}
	info, err := os.Stat(target)
	if err != nil || info.IsDir() {
		return newHTTPError(404, "not found")
	}
	data, err := os.ReadFile(target)
	if err != nil {
		return newHTTPError(404, "not found")
	}
	contentType, ok := mimeTypes[strings.ToLower(filepath.Ext(target))]
	if !ok {
		contentType = "application/octet-stream"
	}
	sendBytes(w, r, 200, map[string]string{
		"Content-Type":   contentType,
		"Content-Length": strconv.Itoa(len(data)),
		"Cache-Control":  cacheControl,
	}, data)
	return nil
}

type renderInput struct {
	template json.RawMessage
	data     json.RawMessage
	format   string
}

func isJSONObject(raw json.RawMessage) bool {
	trimmed := strings.TrimSpace(string(raw))
	return strings.HasPrefix(trimmed, "{")
}

func parseRenderInput(body []byte) (renderInput, error) {
	var generic any
	if err := json.Unmarshal(body, &generic); err != nil {
		return renderInput{}, newHTTPError(400, "request body is not valid JSON")
	}
	if _, ok := generic.(map[string]any); !ok {
		return renderInput{}, newHTTPError(400, "request body must be a JSON object")
	}
	var raw map[string]json.RawMessage
	if err := json.Unmarshal(body, &raw); err != nil {
		return renderInput{}, newHTTPError(400, "request body is not valid JSON")
	}
	template, ok := raw["template"]
	if !ok || !isJSONObject(template) {
		return renderInput{}, newHTTPError(400, "`template` must be the parsed template object")
	}
	data := json.RawMessage(`{}`)
	if value, ok := raw["data"]; ok {
		if !isJSONObject(value) {
			return renderInput{}, newHTTPError(400, "`data` must be a JSON object")
		}
		data = value
	}
	var format string
	if value, ok := raw["format"]; ok {
		if err := json.Unmarshal(value, &format); err != nil {
			return renderInput{}, newHTTPError(400, fmt.Sprintf("`format` must be one of: %s", strings.Join(reportclient.Formats, ", ")))
		}
	} else {
		return renderInput{}, newHTTPError(400, fmt.Sprintf("`format` must be one of: %s", strings.Join(reportclient.Formats, ", ")))
	}
	validFormat := false
	for _, candidate := range reportclient.Formats {
		if format == candidate {
			validFormat = true
			break
		}
	}
	if !validFormat {
		return renderInput{}, newHTTPError(400, fmt.Sprintf("`format` must be one of: %s", strings.Join(reportclient.Formats, ", ")))
	}
	return renderInput{template: template, data: data, format: format}, nil
}

func (s *demoServer) serveRender(w http.ResponseWriter, r *http.Request) error {
	body, err := io.ReadAll(http.MaxBytesReader(w, r.Body, maxBodyBytes))
	if err != nil {
		var tooLarge *http.MaxBytesError
		if errors.As(err, &tooLarge) {
			return newHTTPError(413, fmt.Sprintf("request body is larger than %d bytes", maxBodyBytes))
		}
		return newHTTPError(400, "cannot read the request body")
	}
	input, err := parseRenderInput(body)
	if err != nil {
		return err
	}
	request := reportclient.NewRequest(input.format, input.template).WithData(input.data)
	result, err := s.client.Render(request)
	if err != nil {
		return err
	}
	headers := map[string]string{
		"Content-Type":        result.ContentType(),
		"Content-Length":      strconv.Itoa(len(result.Bytes)),
		"Content-Disposition": fmt.Sprintf(`inline; filename="render.%s"`, result.Format),
		"Cache-Control":       "no-store",
		"X-Erd-Format":        result.Format,
		"X-Erd-Mode":          s.client.Mode(),
		"X-Erd-Output-Bytes":  strconv.Itoa(len(result.Bytes)),
	}
	if result.Pages != nil {
		headers["X-Erd-Pages"] = strconv.Itoa(*result.Pages)
	}
	if result.DurationMS != nil {
		headers["X-Erd-Duration-Ms"] = strconv.Itoa(*result.DurationMS)
	}
	sendBytes(w, r, 200, headers, result.Bytes)
	return nil
}

func (s *demoServer) handle(w http.ResponseWriter, r *http.Request) {
	err := s.route(w, r)
	if err == nil {
		return
	}
	status := 500
	message := "Internal error"
	var requestErr *httpError
	var reportErr *reportclient.ReportError
	switch {
	case errors.As(err, &requestErr):
		status = requestErr.status
		message = requestErr.message
	case errors.As(err, &reportErr) && reportErr.Code == "ECLIENT_CONNECTION":
		status = 502
		message = "The report server could not be reached: " + reportErr.Error()
	case errors.As(err, &reportErr):
		status = 422
		message = reportErr.Error()
	default:
		fmt.Fprintln(os.Stderr, err)
	}
	sendJSON(w, r, status, map[string]string{"error": message})
}

func (s *demoServer) route(w http.ResponseWriter, r *http.Request) error {
	method := r.Method
	path := r.URL.Path

	if method == http.MethodGet || method == http.MethodHead {
		if page, ok := pages[path]; ok {
			return s.servePage(w, r, page)
		}
		if strings.HasPrefix(path, "/assets/") {
			relative := "assets/" + strings.TrimPrefix(path, "/assets/")
			return s.serveStatic(w, r, s.publicDir, relative, "no-cache")
		}
		if strings.HasPrefix(path, "/designer/") {
			relative := strings.TrimPrefix(path, "/designer/")
			cache := "public, max-age=3600"
			if strings.Contains(relative, "/") {
				cache = "public, max-age=86400"
			}
			return s.serveStatic(w, r, filepath.Join(s.root, "designer"), relative, cache)
		}
		if strings.HasPrefix(path, "/api/examples/") {
			kind := strings.TrimPrefix(path, "/api/examples/")
			if !exampleKinds[kind] {
				return newHTTPError(404, "unknown example kind")
			}
			examples, err := loadExamples(kind, s.root)
			if err != nil {
				return err
			}
			sendJSON(w, r, 200, examples)
			return nil
		}
	}

	if path == "/api/render" {
		if method != http.MethodPost {
			return newHTTPError(405, "use POST for /api/render")
		}
		return s.serveRender(w, r)
	}
	if strings.HasPrefix(path, "/api/examples/") && method != http.MethodGet && method != http.MethodHead {
		return newHTTPError(405, "use GET for /api/examples")
	}
	return newHTTPError(404, "not found")
}

func parsePort(raw string) (int, error) {
	port, err := strconv.Atoi(raw)
	if err != nil || port < 0 || port > 65535 || strings.HasPrefix(raw, "+") || strings.HasPrefix(raw, "-") {
		return 0, fmt.Errorf("PORT must be a whole number between 0 and 65535, got %q", raw)
	}
	return port, nil
}

func run() error {
	root, err := repositoryRoot()
	if err != nil {
		return err
	}
	reportURL := os.Getenv("ERD_REPORT_URL")
	if reportURL == "" {
		reportURL = defaultReportURL
	}
	if err := os.Setenv("ERD_REPORT_URL", reportURL); err != nil {
		return err
	}
	client, err := reportclient.FromEnv()
	if err != nil {
		return err
	}
	portRaw := os.Getenv("PORT")
	if portRaw == "" {
		portRaw = "3000"
	}
	port, err := parsePort(portRaw)
	if err != nil {
		return err
	}
	host := os.Getenv("HOST")
	if host == "" {
		host = "127.0.0.1"
	}
	server := &demoServer{
		root:      root,
		publicDir: filepath.Join(root, "examples", "shared", "public"),
		client:    client,
		versions:  &serverVersionReader{client: client},
	}
	listener, err := net.Listen("tcp", net.JoinHostPort(host, strconv.Itoa(port)))
	if err != nil {
		return err
	}
	boundPort := listener.Addr().(*net.TCPAddr).Port
	shownHost := host
	if host == "0.0.0.0" {
		shownHost = "127.0.0.1"
	}
	fmt.Printf("ERD Reporting Go demo: http://%s:%d\n", shownHost, boundPort)
	fmt.Printf("report-server: %s (client mode: %s)\n", reportURL, client.Mode())
	httpServer := &http.Server{Handler: http.HandlerFunc(server.handle)}
	return httpServer.Serve(listener)
}

func main() {
	if err := run(); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
