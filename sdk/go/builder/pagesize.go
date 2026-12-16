// SPDX-License-Identifier: Apache-2.0

package builder

import (
	"encoding/json"

	reportclient "github.com/erdesigns-eu/erd-report-client-go"
	"github.com/erdesigns-eu/erd-report-client-go/builder/gen"
)

// configError is the refusal of a page that does not fit its target.
func configError(message string) error {
	return &reportclient.ReportError{Code: "ECLIENT_CONFIG", Message: message}
}

// targetField reads one string member of a target's wire object, "" when it is not there.
func targetField(target any, path ...string) string {
	current := target
	for _, key := range path {
		m, ok := current.(map[string]any)
		if !ok {
			return ""
		}
		current = m[key]
	}
	text, _ := current.(string)

	return text
}

// sizeFromTarget fills the size of a page written with gen.LabelPage or gen.ReceiptPage from the
// report's target. page is the page's wire object, which this fills; wireTarget is the target as
// it will be written. Any other page is left as the author wrote it. A size the author stated is
// refused, not overridden: two sources for one number can only disagree. A DYMO label page is
// sized from the engine's roll catalogue by the media's sku.
func sizeFromTarget(draft gen.PageNode, page map[string]any, target gen.ReportTarget, wireTarget any) error {
	var want, entry string
	switch draft.(type) {
	case gen.LabelPageDraft:
		want, entry = "label", "LabelPage"
	case gen.ReceiptPageDraft:
		want, entry = "receipt", "ReceiptPage"
	default:
		return nil
	}
	if kind := targetField(wireTarget, "kind"); kind != want {
		return configError(entry + " needs a " + want + " target, and this report's target is " + kind)
	}
	for _, member := range []string{"paperKind", "landscape"} {
		if _, stated := page[member]; stated {
			return configError(entry + " takes no " + member + ": it is for paper pages")
		}
	}
	_, hasWidth := page["width"]
	_, hasHeight := page["height"]
	if want == "label" {
		language := targetField(wireTarget, "language")
		if hasWidth || hasHeight {
			stated := "width"
			switch {
			case hasWidth && hasHeight:
				stated = "width and height"
			case hasHeight:
				stated = "height"
			}

			return configError("a " + language + " label page takes its size from the target's media: omit " + stated)
		}
		width, height, ok := gen.LabelPageSize(target)
		if !ok {
			if gen.LabelLanguage(language) == gen.CatalogueLabelLanguage {
				sku, _ := json.Marshal(targetField(wireTarget, "media", "sku"))

				return configError("the roll catalogue has no media.sku " + string(sku) + ", so a " + language + " label page cannot be sized")
			}

			return configError("a " + language + " label needs a positive target.media.width and target.media.height to derive its page size")
		}
		page["width"], page["height"] = width, height

		return nil
	}
	if hasWidth {
		return configError("a receipt page takes its width from the roll: omit width and state the design height")
	}
	if _, ok := page["height"].(json.Number); !ok {
		return configError("a receipt page states its design height")
	}
	width, ok := gen.ReceiptPageWidth(target)
	if !ok {
		return configError("a receipt needs target.paperWidth (58mm or 80mm) and a positive target.density to derive its page width")
	}
	page["width"] = width

	return nil
}
