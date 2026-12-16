// SPDX-License-Identifier: Apache-2.0

package reportclient

import "encoding/json"

// Subreport is one entry of the request's reports, in the order it was added: the manifest names
// each subreport by byte count, so the order has to survive.
type Subreport struct {
	Name     string
	Template json.RawMessage
}

// Request is one render request. Every JSON member is carried as its exact bytes, so the manifest
// this client writes is byte-identical to the other clients' — a template or data document is
// never re-encoded, and its key order stays the caller's.
type Request struct {
	Format     string
	Template   json.RawMessage
	TemplateID string
	Data       json.RawMessage
	Page       *int
	Options    json.RawMessage

	Locale        string
	TimeZone      string
	StyleSheet    json.RawMessage
	ExportOptions json.RawMessage
	Parameters    json.RawMessage
	Now           json.RawMessage

	Reports []Subreport

	SigningProfile string
	Password       string
	EncryptionType string

	IdempotencyKey string
	TimeoutMS      *int
	MaxRetries     *int
}

// PDF is a paper render of the template.
func PDF(template json.RawMessage) Request {
	return NewRequest("pdf", template)
}

// NewRequest is a render of the template in any of the nineteen formats.
func NewRequest(format string, template json.RawMessage) Request {
	return Request{Format: format, Template: template}
}

// TemplateByID names a stored template (Cloud only).
func TemplateByID(id string) Request {
	return Request{Format: "pdf", TemplateID: id}
}

func (r Request) formatName() string {
	if r.Format == "" {
		return "pdf"
	}
	return r.Format
}

// WithData carries the exact data document.
func (r Request) WithData(data json.RawMessage) Request {
	r.Data = data
	return r
}

// WithDataValue marshals a value into the data document.
func (r Request) WithDataValue(value any) (Request, error) {
	data, err := json.Marshal(value)
	if err != nil {
		return r, clientConfig("data is not serialisable as JSON: %v", err)
	}
	return r.WithData(data), nil
}

// WithOptions carries the raster options as given: a value range is the engine's decision.
func (r Request) WithOptions(options json.RawMessage) Request {
	r.Options = options
	return r
}

func (r Request) WithPage(page int) Request {
	r.Page = intPtr(page)
	return r
}

func (r Request) WithLocale(locale string) Request {
	r.Locale = locale
	return r
}

func (r Request) WithTimeZone(timeZone string) Request {
	r.TimeZone = timeZone
	return r
}

func (r Request) WithStyleSheet(styles json.RawMessage) Request {
	r.StyleSheet = styles
	return r
}

func (r Request) WithExportOptions(options json.RawMessage) Request {
	r.ExportOptions = options
	return r
}

// FacturXOptions is `exportOptions.facturX`: the Factur-X (CII) profile and the BT-11 project name.
type FacturXOptions struct {
	CiiProfile  string `json:"ciiProfile,omitempty"` // "facturx" or "cend16b"
	ProjectName string `json:"projectName,omitempty"`
}

// TabularOptions is `exportOptions.tabular`: the table to export and how csv, tsv and json write
// it. A pointer member is sent only when set, so the engine's default stays in force otherwise.
type TabularOptions struct {
	Table        string  `json:"table,omitempty"`
	Header       *bool   `json:"header,omitempty"`
	Totals       *bool   `json:"totals,omitempty"`
	NullText     *string `json:"nullText,omitempty"`
	LineEnding   string  `json:"lineEnding,omitempty"` // "crlf" or "lf"
	Quote        string  `json:"quote,omitempty"`      // "minimal" or "all"
	Bom          *bool   `json:"bom,omitempty"`
	FormulaGuard *bool   `json:"formulaGuard,omitempty"`
	TypedValues  *bool   `json:"typedValues,omitempty"`
	Pretty       *bool   `json:"pretty,omitempty"`
}

// WithFacturX sets exportOptions.facturX, keeping any other export block already set.
func (r Request) WithFacturX(options FacturXOptions) (Request, error) {
	return r.withExportBlock("facturX", options)
}

// WithTabular sets exportOptions.tabular, keeping any other export block already set.
func (r Request) WithTabular(options TabularOptions) (Request, error) {
	return r.withExportBlock("tabular", options)
}

func (r Request) withExportBlock(name string, block any) (Request, error) {
	blocks := map[string]json.RawMessage{}
	if len(r.ExportOptions) > 0 {
		if err := json.Unmarshal(r.ExportOptions, &blocks); err != nil {
			return r, clientConfig("exportOptions must be a JSON object: %v", err)
		}
	}
	encoded, err := json.Marshal(block)
	if err != nil {
		return r, clientConfig("cannot encode exportOptions.%s: %v", name, err)
	}
	blocks[name] = encoded
	merged, err := json.Marshal(blocks)
	if err != nil {
		return r, clientConfig("cannot encode exportOptions: %v", err)
	}
	r.ExportOptions = merged
	return r, nil
}

func (r Request) WithParameters(parameters json.RawMessage) Request {
	r.Parameters = parameters
	return r
}

// WithNow is the one instant now() answers: epoch milliseconds or ISO-8601 with offset.
func (r Request) WithNow(now json.RawMessage) Request {
	r.Now = now
	return r
}

func (r Request) WithReport(name string, template json.RawMessage) Request {
	r.Reports = append(append([]Subreport{}, r.Reports...), Subreport{Name: name, Template: template})
	return r
}

// WithSigningProfile names a profile the host configured; a request never names PEM paths.
func (r Request) WithSigningProfile(profile string) Request {
	r.SigningProfile = profile
	return r
}

func (r Request) WithPassword(password string) Request {
	return r.WithPasswordType(password, "strong")
}

func (r Request) WithPasswordType(password, encryptionType string) Request {
	r.Password = password
	r.EncryptionType = encryptionType
	return r
}

func (r Request) WithIdempotencyKey(key string) Request {
	r.IdempotencyKey = key
	return r
}

func (r Request) WithTimeoutMS(milliseconds int) Request {
	r.TimeoutMS = intPtr(milliseconds)
	return r
}

// WithMaxRetries overrides the client's automatic retry count for this call.
func (r Request) WithMaxRetries(retries int) Request {
	r.MaxRetries = intPtr(retries)
	return r
}

// rawJSON marshals a value, for callers that build members in Go.
func rawJSON(value any, what string) (json.RawMessage, error) {
	bytes, err := json.Marshal(value)
	if err != nil {
		return nil, clientConfig("%s is not serialisable as JSON: %v", what, err)
	}
	return bytes, nil
}
