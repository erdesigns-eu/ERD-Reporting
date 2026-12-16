// SPDX-License-Identifier: Apache-2.0

package reportclient

import "os"

// Result is one rendered document: the bytes, and the same result line the engine wrote. Fields
// the format does not have stay nil, so a caller can tell "zero" from "not part of this format".
type Result struct {
	Bytes     []byte
	Format    string
	Mode      string
	Target    string
	RequestID string

	Pages         *int
	DurationMS    *int
	PageWidthPT   *float64
	PageHeightPT  *float64
	DPI           *int
	PixelWidth    *int
	PixelHeight   *int
	StyleSHA256   *string
	ContentWidth  *float64
	ContentHeight *float64

	// Line is the result line exactly as it was answered, for members this struct does not name.
	Line map[string]any
}

func resultFrom(line ResultLine, values map[string]any, document []byte, mode string) *Result {
	return &Result{
		Bytes:         document,
		Format:        line.Format,
		Mode:          mode,
		Target:        line.Target,
		RequestID:     line.RequestID,
		Pages:         line.PageCount,
		DurationMS:    line.DurationMS,
		PageWidthPT:   line.PageWidthPT,
		PageHeightPT:  line.PageHeightPT,
		DPI:           line.DPI,
		PixelWidth:    line.PixelWidth,
		PixelHeight:   line.PixelHeight,
		StyleSHA256:   line.StyleSHA256,
		ContentWidth:  line.ContentWidth,
		ContentHeight: line.ContentHeight,
		Line:          values,
	}
}

// OutputBytes is the document's length.
func (r *Result) OutputBytes() int { return len(r.Bytes) }

var contentTypes = map[string]string{
	"pdf":      "application/pdf",
	"docx":     "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
	"xlsx":     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
	"html":     "text/html; charset=utf-8",
	"peppol":   "application/xml",
	"facturx":  "application/pdf",
	"iso20022": "application/xml",
	"csv":      "text/csv; charset=utf-8",
	"tsv":      "text/tab-separated-values; charset=utf-8",
	"json":     "application/json",
	"png":      "image/png",
	"jpeg":     "image/jpeg",
	"webp":     "image/webp",
	"zpl":      "application/vnd.erdesigns.zpl",
	"tspl":     "application/vnd.erdesigns.tspl",
	"epl2":     "application/vnd.erdesigns.epl2",
	"cpcl":     "application/vnd.erdesigns.cpcl",
	"dymo":     "application/vnd.erdesigns.dymo",
	"escpos":   "application/vnd.erdesigns.escpos",
}

// ContentTypeFor is the media type of a format's document, the same in all seven clients.
func ContentTypeFor(format string) string {
	if contentType, ok := contentTypes[format]; ok {
		return contentType
	}
	return "application/octet-stream"
}

// ContentType is this document's media type.
func (r *Result) ContentType() string { return ContentTypeFor(r.Format) }

// Save writes the document.
func (r *Result) Save(path string) error {
	if err := os.WriteFile(path, r.Bytes, 0o644); err != nil {
		return connection("cannot write %s: %v", path, err)
	}
	return nil
}
