// SPDX-License-Identifier: Apache-2.0

package reportclient

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

type httpTransport struct {
	client  *http.Client
	baseURL string
	apiKey  string
	cloud   bool
}

func (t *httpTransport) mode() string {
	if t.cloud {
		return "cloud"
	}
	return "container"
}

// renderBody is the JSON request the service speaks; the template travels as its own bytes.
func (t *httpTransport) renderBody(request Request) (map[string]any, string, error) {
	body := map[string]any{"format": request.formatName()}
	if len(request.Template) > 0 {
		body["template"] = json.RawMessage(request.Template)
	}
	if len(request.Data) > 0 {
		body["data"] = json.RawMessage(request.Data)
	}
	options := map[string]any{}
	if len(request.Options) > 0 {
		var given map[string]json.RawMessage
		if err := json.Unmarshal(request.Options, &given); err != nil {
			return nil, "", clientConfig("options must be a JSON object: %v", err)
		}
		for member, value := range given {
			options[member] = value
		}
	}
	if request.Page != nil {
		options["page"] = *request.Page
	}
	if request.Locale != "" {
		options["locale"] = request.Locale
	}
	if request.TimeZone != "" {
		options["timeZone"] = request.TimeZone
	}
	if request.Password != "" {
		options["password"] = request.Password
		if request.EncryptionType != "" {
			options["encryptionType"] = request.EncryptionType
		}
	}
	if len(request.ExportOptions) > 0 {
		var export map[string]json.RawMessage
		if err := json.Unmarshal(request.ExportOptions, &export); err != nil {
			return nil, "", clientConfig("exportOptions must be a JSON object: %v", err)
		}
		for _, block := range []string{"pdf", "docx"} {
			if _, present := export[block]; present {
				return nil, "", unsupported("exportOptions."+block,
					"the Cloud API takes only xlsx, html, facturX and tabular export options; "+block+" goes into the template", t.mode())
			}
		}
		for block, member := range map[string]string{"xlsx": "xlsx", "html": "html", "facturX": "facturx", "tabular": "tabular"} {
			if value, present := export[block]; present {
				options[member] = value
			}
		}
	}
	if len(options) > 0 {
		body["options"] = options
	}
	if len(request.StyleSheet) > 0 {
		body["styleSheet"] = json.RawMessage(request.StyleSheet)
	}
	if len(request.Parameters) > 0 {
		body["parameters"] = json.RawMessage(request.Parameters)
	}
	if len(request.Now) > 0 {
		body["now"] = json.RawMessage(request.Now)
	}
	if len(request.Reports) > 0 {
		reports := make([]map[string]any, 0, len(request.Reports))
		for _, report := range request.Reports {
			reports = append(reports, map[string]any{
				"name":     report.Name,
				"template": json.RawMessage(report.Template),
			})
		}
		body["reports"] = reports
	}
	if request.SigningProfile != "" {
		body["signingProfile"] = request.SigningProfile
	}

	path := "/v1/render"
	if t.cloud && request.TemplateID != "" {
		path = "/v1/render/template/" + url.PathEscape(request.TemplateID)
	} else if request.TemplateID != "" {
		return nil, "", unsupported("templateId", "a stored template is a Cloud feature; send the template itself", t.mode())
	}
	return body, path, nil
}

func (t *httpTransport) newRequest(ctx context.Context, method, path string, payload []byte, idempotencyKey string) (*http.Request, error) {
	var body io.Reader
	if payload != nil {
		body = bytes.NewReader(payload)
	}
	request, err := http.NewRequestWithContext(ctx, method, strings.TrimSuffix(t.baseURL, "/")+path, body)
	if err != nil {
		return nil, clientConfig("cannot build the request: %v", err)
	}
	if payload != nil {
		request.Header.Set("Content-Type", "application/json")
	}
	if t.cloud {
		request.Header.Set("Authorization", "Bearer "+t.apiKey)
		request.Header.Set("Accept", "application/json, application/octet-stream")
	}
	if idempotencyKey != "" {
		request.Header.Set("Idempotency-Key", idempotencyKey)
	}
	return request, nil
}

// send posts a render and reads the answers this client refuses to guess about.
func (t *httpTransport) send(ctx context.Context, request Request, idempotencyKey string) (*Result, error) {
	body, path, err := t.renderBody(request)
	if err != nil {
		return nil, err
	}
	payload, err := json.Marshal(body)
	if err != nil {
		return nil, clientConfig("the request is not serialisable: %v", err)
	}
	httpRequest, err := t.newRequest(ctx, http.MethodPost, path, payload, idempotencyKey)
	if err != nil {
		return nil, err
	}
	response, err := t.client.Do(httpRequest)
	if err != nil {
		return nil, connection("the service did not answer: %v", err)
	}
	defer response.Body.Close()
	answer, err := io.ReadAll(response.Body)
	if err != nil {
		return nil, connection("the answer broke off: %v", err)
	}
	if response.StatusCode < 200 || response.StatusCode > 299 {
		return nil, t.errorFor(response.StatusCode, response.Header, answer)
	}
	return resultFromResponse(response.Header, answer, t.mode(), request.formatName())
}

// open starts a streaming render and leaves the body open.
func (t *httpTransport) open(ctx context.Context, request Request, idempotencyKey string) (*http.Response, error) {
	body, path, err := t.renderBody(request)
	if err != nil {
		return nil, err
	}
	payload, err := json.Marshal(body)
	if err != nil {
		return nil, clientConfig("the request is not serialisable: %v", err)
	}
	httpRequest, err := t.newRequest(ctx, http.MethodPost, path, payload, idempotencyKey)
	if err != nil {
		return nil, err
	}
	response, err := t.client.Do(httpRequest)
	if err != nil {
		return nil, connection("the service did not answer: %v", err)
	}
	if response.StatusCode < 200 || response.StatusCode > 299 {
		defer response.Body.Close()
		answer, _ := io.ReadAll(response.Body)
		return nil, t.errorFor(response.StatusCode, response.Header, answer)
	}
	return response, nil
}

func (t *httpTransport) postBytes(ctx context.Context, path string, payload []byte) ([]byte, error) {
	request, err := t.newRequest(ctx, http.MethodPost, path, payload, "")
	if err != nil {
		return nil, err
	}
	request.Header.Set("Content-Type", "application/octet-stream")
	response, err := t.client.Do(request)
	if err != nil {
		return nil, connection("the service did not answer: %v", err)
	}
	defer response.Body.Close()
	answer, _ := io.ReadAll(response.Body)
	if response.StatusCode < 200 || response.StatusCode > 299 {
		return nil, t.errorFor(response.StatusCode, response.Header, answer)
	}
	return answer, nil
}

func (t *httpTransport) get(ctx context.Context, path string) (int, []byte, http.Header, error) {
	request, err := t.newRequest(ctx, http.MethodGet, path, nil, "")
	if err != nil {
		return 0, nil, nil, err
	}
	if t.cloud {
		request.Header.Set("Accept", "application/json")
	}
	response, err := t.client.Do(request)
	if err != nil {
		return 0, nil, nil, connection("the service did not answer: %v", err)
	}
	defer response.Body.Close()
	answer, _ := io.ReadAll(response.Body)
	return response.StatusCode, answer, response.Header, nil
}

func (t *httpTransport) errorFor(status int, header http.Header, body []byte) *ReportError {
	exitCode := 0
	if header.Get("X-Erd-Exit") != "" {
		exitCode, _ = strconv.Atoi(header.Get("X-Erd-Exit"))
	}

	values := ParseDiagnostic(string(body))
	code, message, pointer, detail, requestID := "", "", "", "", ""

	// The byte route answers the flat diagnostic; the JSON route answers the Cloud
	// envelope. Both keep the same code, pointer and detail.
	if envelope := parseErrorEnvelope(body); envelope != nil {
		code = envelope.Code
		message = envelope.Message
		requestID = envelope.RequestID
		if pointerValue, ok := envelope.Details["pointer"].(string); ok {
			pointer = pointerValue
		}
		if detailValue, ok := envelope.Details["detail"].(string); ok {
			detail = detailValue
		}
	} else if values != nil {
		code = memberString(values, "code")
		detail = memberString(values, "detail")
		pointer = memberString(values, "pointer")
		message = detail
	}

	if code == "" {
		code = "ERENDERER"
	}
	if message == "" {
		message = http.StatusText(status) + " from the render service"
	}
	if requestID == "" {
		requestID = header.Get("X-Request-Id")
	}
	if exitCode == 0 {
		exitCode = statusToExit(status)
	}
	error := &ReportError{
		Code:      code,
		Message:   message,
		Status:    intPtr(status),
		ExitCode:  intPtr(exitCode),
		Pointer:   pointer,
		Detail:    detail,
		RequestID: requestID,
	}
	if exitCode == 1 || status == 429 || status == 503 || status == 504 {
		error.Retryable = true
	}
	return error
}

// errorEnvelope is the Cloud-shaped failure every JSON route uses.
type errorEnvelope struct {
	Code      string         `json:"code"`
	Message   string         `json:"message"`
	Details   map[string]any `json:"details"`
	RequestID string         `json:"request_id"`
}

// parseErrorEnvelope returns the envelope, or nil for a flat diagnostic or plain text.
func parseErrorEnvelope(body []byte) *errorEnvelope {
	var wrapped struct {
		Error errorEnvelope `json:"error"`
	}
	if json.Unmarshal(body, &wrapped) != nil || wrapped.Error.Code == "" {
		return nil
	}
	return &wrapped.Error
}

func statusToExit(status int) int {
	switch status {
	case 400:
		return 2
	case 422:
		return 3
	case 500:
		return 5
	case 429, 503, 504:
		return 1
	}
	return 5
}

func resultFromResponse(header http.Header, document []byte, mode, fallbackFormat string) (*Result, error) {
	line := ResultLine{Format: fallbackFormat, OutputBytes: len(document)}
	values := map[string]any{}
	if raw := header.Get("X-Erd-Result"); raw != "" {
		if err := json.Unmarshal([]byte(raw), &line); err != nil {
			return nil, clientConfig("the result header is not JSON: %v", err)
		}
		_ = json.Unmarshal([]byte(raw), &values)
	}
	if header.Get("X-Erd-Format") != "" {
		line.Format = header.Get("X-Erd-Format")
	}
	if header.Get("X-Page-Count") != "" {
		pages, _ := strconv.Atoi(header.Get("X-Page-Count"))
		line.PageCount = intPtr(pages)
		values["page_count"] = pages
	}
	if header.Get("X-Render-Duration-Ms") != "" {
		duration, _ := strconv.Atoi(header.Get("X-Render-Duration-Ms"))
		line.DurationMS = intPtr(duration)
		values["duration_ms"] = duration
	}
	if line.Target == "" {
		line.Target = header.Get("X-Erd-Target")
		if line.Target == "" {
			line.Target = header.Get("X-Render-Target")
		}
	}
	if line.RequestID == "" {
		line.RequestID = header.Get("X-Request-Id")
	}
	line.OutputBytes = len(document)
	if line.Format == "" {
		return nil, clientConfig("the service answered without a format")
	}
	if _, ok := values["format"]; !ok {
		values["format"] = line.Format
	}
	if _, ok := values["page_count"]; !ok && line.PageCount != nil {
		values["page_count"] = *line.PageCount
	}
	if _, ok := values["duration_ms"]; !ok && line.DurationMS != nil {
		values["duration_ms"] = *line.DurationMS
	}
	if _, ok := values["target"]; !ok && line.Target != "" {
		values["target"] = line.Target
	}
	if _, ok := values["request_id"]; !ok && line.RequestID != "" {
		values["request_id"] = line.RequestID
	}
	return resultFrom(line, values, document, mode), nil
}

func concurrencyInfo(raw json.RawMessage) ConcurrencyInfo {
	trimmed := []byte(string(raw))
	if len(trimmed) == 0 {
		return ConcurrencyInfo{}
	}
	if trimmed[0] == '{' {
		var nested struct {
			Max      int  `json:"max"`
			InFlight *int `json:"inFlight"`
			Queued   *int `json:"queued"`
		}
		if json.Unmarshal(trimmed, &nested) == nil {
			return ConcurrencyInfo{Max: nested.Max, InFlight: nested.InFlight, Queued: nested.Queued}
		}
		return ConcurrencyInfo{}
	}
	number, err := strconv.Atoi(string(trimmed))
	if err != nil {
		return ConcurrencyInfo{}
	}
	return ConcurrencyInfo{Max: number}
}

func streamMetadata(header http.Header, format, mode string) StreamMetadata {
	metadata := StreamMetadata{
		Format:      format,
		ContentType: ContentTypeFor(format),
		Mode:        mode,
		Target:      header.Get("X-Erd-Target"),
		RequestID:   header.Get("X-Request-Id"),
	}
	if metadata.Target == "" {
		metadata.Target = header.Get("X-Render-Target")
	}
	if header.Get("X-Erd-Result") != "" {
		var line ResultLine
		if json.Unmarshal([]byte(header.Get("X-Erd-Result")), &line) == nil {
			metadata.Pages = line.PageCount
			metadata.DurationMS = line.DurationMS
			if line.Target != "" {
				metadata.Target = line.Target
			}
			if line.RequestID != "" {
				metadata.RequestID = line.RequestID
			}
		}
	}
	if header.Get("X-Page-Count") != "" {
		pages, _ := strconv.Atoi(header.Get("X-Page-Count"))
		metadata.Pages = intPtr(pages)
	}
	if header.Get("X-Render-Duration-Ms") != "" {
		duration, _ := strconv.Atoi(header.Get("X-Render-Duration-Ms"))
		metadata.DurationMS = intPtr(duration)
	}
	return metadata
}

func streamLine(header http.Header, format string) (*ResultLine, map[string]any) {
	if header.Get("X-Erd-Result") == "" {
		return nil, nil
	}
	var line ResultLine
	raw := []byte(header.Get("X-Erd-Result"))
	if json.Unmarshal(raw, &line) != nil {
		return nil, nil
	}
	values := map[string]any{}
	_ = json.Unmarshal(raw, &values)
	if line.Format == "" {
		line.Format = format
	}
	if line.RequestID == "" {
		line.RequestID = header.Get("X-Request-Id")
	}
	if line.Target == "" {
		line.Target = header.Get("X-Erd-Target")
		if line.Target == "" {
			line.Target = header.Get("X-Render-Target")
		}
	}
	if _, ok := values["request_id"]; !ok && line.RequestID != "" {
		values["request_id"] = line.RequestID
	}
	if _, ok := values["target"]; !ok && line.Target != "" {
		values["target"] = line.Target
	}
	return &line, values
}
