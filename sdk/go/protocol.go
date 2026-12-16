// SPDX-License-Identifier: Apache-2.0

package reportclient

import (
	"bytes"
	"encoding/json"
	"fmt"
	"strconv"
)

// ProtocolVersion is the manifest's protocol member.
const ProtocolVersion = 2

// Formats are the nineteen output formats the engine renders.
var Formats = []string{
	"pdf", "docx", "xlsx", "html", "peppol", "facturx", "iso20022", "csv", "tsv", "json", "png", "jpeg", "webp",
	"zpl", "tspl", "epl2", "cpcl", "dymo", "escpos",
}

var imageFormats = map[string]bool{"png": true, "jpeg": true, "webp": true}

var manifestMembers = []string{
	"protocol", "sections", "format", "page", "options", "resources", "fonts", "locale",
	"timeZone", "styleSheet", "exportOptions", "parameters", "now", "signing",
	"signingProfile", "encryptionType",
}

// Host is the host-side configuration; a request can never name these, least of all PEM paths.
type Host struct {
	FontsPath                string
	ResourcesPath            string
	SigningProfiles          map[string]json.RawMessage
	SigningProfilesSupported bool
}

// Encode builds the whole protocol-2 request: the manifest line and its sections.
func Encode(request Request, host Host, mode string) ([]byte, error) {
	format := request.formatName()

	if len(request.Template) == 0 {
		return nil, clientConfig("a template is required; templateId exists only on the Cloud transport")
	}
	if request.Page != nil && !imageFormats[format] {
		return nil, clientConfig("page belongs to png, jpeg and webp; a %s render carries every page", format)
	}
	if len(request.Options) > 0 && !imageFormats[format] {
		return nil, clientConfig("options belongs to png, jpeg and webp; a %s render takes none", format)
	}
	if request.Password != "" || request.EncryptionType != "" {
		if format != "xlsx" {
			return nil, clientConfig("a password belongs to xlsx; a %s render takes none", format)
		}
		if request.Password == "" {
			return nil, clientConfig("a password must not be empty")
		}
	}
	if request.EncryptionType != "" && request.Password == "" {
		return nil, clientConfig("encryptionType needs a password")
	}

	var signing []byte
	if request.SigningProfile != "" {
		if format != "pdf" {
			return nil, clientConfig("a signing profile belongs to pdf; a %s render cannot be signed", format)
		}
		if mode == "binary" {
			profile, ok := host.SigningProfiles[request.SigningProfile]
			if !ok {
				return nil, clientConfig("no signing profile %q is configured for the binary", request.SigningProfile)
			}
			signing = profile
		} else if !host.SigningProfilesSupported {
			return nil, unsupported("signingProfile", "the installed server does not advertise signing profiles", mode)
		}
	}

	templateBytes, err := compactJSON(request.Template)
	if err != nil {
		return nil, err
	}
	dataBytes := []byte("{}")
	if len(request.Data) > 0 {
		dataBytes, err = compactJSON(request.Data)
		if err != nil {
			return nil, err
		}
	}

	var reportBytes [][]byte
	sizes := make([]string, 0, len(request.Reports))
	for _, report := range request.Reports {
		if len(report.Template) == 0 {
			return nil, clientConfig("the subreport %q is not an object", report.Name)
		}
		var only map[string]json.RawMessage
		if err := json.Unmarshal(report.Template, &only); err == nil && len(only) == 1 && only["templateId"] != nil {
			return nil, unsupported("reports.templateId",
				"a subreport by template id is a Cloud feature; send the template itself", mode)
		}
		compacted, err := compactJSON(report.Template)
		if err != nil {
			return nil, err
		}
		reportBytes = append(reportBytes, compacted)
		sizes = append(sizes, quote(report.Name)+":"+strconv.Itoa(len(compacted)))
	}

	password := []byte(request.Password)

	var sections bytes.Buffer
	sections.WriteString(`{"template":`)
	sections.WriteString(strconv.Itoa(len(templateBytes)))
	sections.WriteString(`,"data":`)
	sections.WriteString(strconv.Itoa(len(dataBytes)))
	if len(reportBytes) > 0 {
		sections.WriteString(`,"reports":{`)
		for index, entry := range sizes {
			if index > 0 {
				sections.WriteByte(',')
			}
			sections.WriteString(entry)
		}
		sections.WriteByte('}')
	}
	if len(password) > 0 {
		sections.WriteString(`,"password":`)
		sections.WriteString(strconv.Itoa(len(password)))
	}
	sections.WriteByte('}')

	var manifest bytes.Buffer
	manifest.WriteString(`{"protocol":`)
	manifest.WriteString(strconv.Itoa(ProtocolVersion))
	manifest.WriteString(`,"sections":`)
	manifest.Write(sections.Bytes())
	manifest.WriteString(`,"format":`)
	manifest.WriteString(quote(format))

	member := func(name string, value []byte) {
		manifest.WriteByte(',')
		manifest.WriteString(quote(name))
		manifest.WriteByte(':')
		manifest.Write(value)
	}
	intMember := func(name string, value int) {
		member(name, []byte(strconv.Itoa(value)))
	}

	if request.Page != nil {
		intMember("page", *request.Page)
	}
	if len(request.Options) > 0 {
		compacted, err := compactJSON(request.Options)
		if err != nil {
			return nil, err
		}
		member("options", compacted)
	}
	if host.ResourcesPath != "" {
		member("resources", []byte(quote(host.ResourcesPath)))
	}
	if host.FontsPath != "" {
		member("fonts", []byte(quote(host.FontsPath)))
	}
	if request.Locale != "" {
		member("locale", []byte(quote(request.Locale)))
	}
	if request.TimeZone != "" {
		member("timeZone", []byte(quote(request.TimeZone)))
	}
	for _, entry := range []struct {
		name  string
		value json.RawMessage
	}{
		{"styleSheet", request.StyleSheet},
		{"exportOptions", request.ExportOptions},
		{"parameters", request.Parameters},
		{"now", request.Now},
	} {
		if len(entry.value) > 0 {
			compacted, err := compactJSON(entry.value)
			if err != nil {
				return nil, err
			}
			member(entry.name, compacted)
		}
	}
	if signing != nil {
		compacted, err := compactJSON(signing)
		if err != nil {
			return nil, err
		}
		member("signing", compacted)
	} else if request.SigningProfile != "" {
		member("signingProfile", []byte(quote(request.SigningProfile)))
	}
	if request.EncryptionType != "" {
		member("encryptionType", []byte(quote(request.EncryptionType)))
	}
	manifest.WriteByte('}')

	var total int
	total = manifest.Len() + 1 + len(templateBytes) + len(dataBytes) + len(password)
	for _, report := range reportBytes {
		total += len(report)
	}
	payload := make([]byte, 0, total)
	payload = append(payload, manifest.Bytes()...)
	payload = append(payload, '\n')
	payload = append(payload, templateBytes...)
	payload = append(payload, dataBytes...)
	for _, report := range reportBytes {
		payload = append(payload, report...)
	}
	payload = append(payload, password...)
	return payload, nil
}

// ResultLine is the engine's result line, as protocol version 2 writes it.
type ResultLine struct {
	Protocol      int      `json:"protocol"`
	Format        string   `json:"format"`
	PageCount     *int     `json:"page_count"`
	DurationMS    *int     `json:"duration_ms"`
	PageWidthPT   *float64 `json:"page_width_pt"`
	PageHeightPT  *float64 `json:"page_height_pt"`
	OutputBytes   int      `json:"outputBytes"`
	DPI           *int     `json:"dpi"`
	PixelWidth    *int     `json:"pixel_width"`
	PixelHeight   *int     `json:"pixel_height"`
	StyleSHA256   *string  `json:"style_sha256"`
	ContentWidth  *float64 `json:"content_width"`
	ContentHeight *float64 `json:"content_height"`
	Target        string   `json:"target"`
	RequestID     string   `json:"request_id"`
}

// UnmarshalJSON reads the result line. A raster label or receipt reports a fractional dpi (203.2
// for a label at 8 dots/mm), so dpi is read as a number and truncated to whole dpi, as the Python
// client does; the exact value stays in Result.Line.
func (l *ResultLine) UnmarshalJSON(data []byte) error {
	type plainResultLine ResultLine
	aux := &struct {
		*plainResultLine
		DPI json.RawMessage `json:"dpi"`
	}{plainResultLine: (*plainResultLine)(l)}
	if err := json.Unmarshal(data, aux); err != nil {
		return err
	}
	l.DPI = nil
	if len(aux.DPI) == 0 || string(aux.DPI) == "null" {
		return nil
	}
	var value float64
	if err := json.Unmarshal(aux.DPI, &value); err != nil {
		return err
	}
	truncated := int(value)
	l.DPI = &truncated
	return nil
}

// DecodeStdout splits the binary's standard output into its result line, that line's members and
// the document.
func DecodeStdout(stdout []byte) (ResultLine, map[string]any, []byte, error) {
	newline := bytes.IndexByte(stdout, '\n')
	if newline < 0 {
		return ResultLine{}, nil, nil, clientConfig("the renderer wrote no result line")
	}
	lineBytes := bytes.TrimSpace(stdout[:newline])
	var line ResultLine
	if err := json.Unmarshal(lineBytes, &line); err != nil {
		return ResultLine{}, nil, nil, clientConfig("the renderer's result line is not JSON: %v", err)
	}
	values := map[string]any{}
	_ = json.Unmarshal(lineBytes, &values)
	start := newline + 1
	end := start + line.OutputBytes
	if end > len(stdout) {
		return ResultLine{}, nil, nil, clientConfig(
			"the renderer promised %d bytes but wrote %d", line.OutputBytes, len(stdout)-start)
	}
	document := make([]byte, line.OutputBytes)
	copy(document, stdout[start:end])
	return line, values, document, nil
}

// ParseDiagnostic reads a refusal line from the binary's standard error or a container's body.
func ParseDiagnostic(text string) map[string]any {
	trimmed := bytes.TrimSpace([]byte(text))
	if len(trimmed) == 0 {
		return nil
	}
	firstLine := trimmed
	if index := bytes.IndexByte(trimmed, '\n'); index >= 0 {
		firstLine = bytes.TrimSpace(trimmed[:index])
	}
	candidate := trimmed
	if len(firstLine) > 0 && firstLine[0] == '{' {
		candidate = firstLine
	}
	var parsed map[string]any
	if err := json.Unmarshal(candidate, &parsed); err == nil {
		return parsed
	}
	detail := string(trimmed)
	if len(detail) > 500 {
		detail = detail[:500]
	}
	return map[string]any{"detail": detail}
}

// StatusForExit is the HTTP status a protocol exit code answers.
func StatusForExit(exitCode int) int {
	switch exitCode {
	case 0:
		return 200
	case 2:
		return 400
	case 3, 4, 5:
		return 422
	default:
		return 500
	}
}

// compactJSON strips the whitespace outside strings: the corpus writes the canonical, compact
// form, and the bytes are the template's identity in the manifest.
func compactJSON(raw []byte) ([]byte, error) {
	if !json.Valid(raw) {
		return nil, clientConfig("a member is not valid JSON: %s", preview(raw))
	}
	compacted := make([]byte, 0, len(raw))
	inString, escaped := false, false
	for _, character := range raw {
		if inString {
			compacted = append(compacted, character)
			if escaped {
				escaped = false
			} else if character == '\\' {
				escaped = true
			} else if character == '"' {
				inString = false
			}
			continue
		}
		switch character {
		case '"':
			inString = true
			compacted = append(compacted, character)
		case ' ', '\t', '\n', '\r':
			// Insignificant outside strings.
		default:
			compacted = append(compacted, character)
		}
	}
	return compacted, nil
}

func preview(raw []byte) string {
	if len(raw) > 80 {
		return string(raw[:80]) + "..."
	}
	return string(raw)
}

func quote(value string) string {
	bytes, err := json.Marshal(value)
	if err != nil {
		panic(fmt.Sprintf("cannot quote %q: %v", value, err))
	}
	return string(bytes)
}

func memberString(values map[string]any, member string) string {
	if values == nil {
		return ""
	}
	if text, ok := values[member].(string); ok {
		return text
	}
	return ""
}
