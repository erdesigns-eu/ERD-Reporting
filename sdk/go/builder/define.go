// SPDX-License-Identifier: Apache-2.0

// Package builder is the typed report builder.
//
// [Define] takes a [gen.ReportTemplate] whose pages are built with [gen.Page], its bands with
// gen.Band.<Kind>(...) and its elements with gen.El.<Kind>(...). The result's JSON is the
// document a render request carries. Every type, vocabulary, constructor and setter comes from
// package gen, which is written from the template SSoT; this package and package draft are the
// hand-written layer.
package builder

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"

	"github.com/erdesigns-eu/erd-report-client-go/builder/gen"
)

// Built is a finished template: the wire document.
type Built struct {
	template map[string]any
}

// Template returns a deep copy of the wire document: exactly what a render request's template
// carries.
func (b *Built) Template() map[string]any {
	return copyTree(b.template).(map[string]any)
}

// Kind returns the target kind: "paper", "label" or "receipt".
func (b *Built) Kind() string {
	target, _ := b.template["target"].(map[string]any)
	kind, _ := target["kind"].(string)

	return kind
}

// JSON returns the template text, for reportclient.PDF and reportclient.NewRequest.
func (b *Built) JSON() json.RawMessage {
	out, err := json.Marshal(b.template)
	if err != nil {
		// The tree came out of encoding/json, so it always marshals again.
		panic(fmt.Sprintf("builder: a built template cannot be marshalled: %v", err))
	}

	return out
}

// MarshalJSON makes json.Marshal(built) the template text.
func (b *Built) MarshalJSON() ([]byte, error) {
	return b.JSON(), nil
}

// With returns a new report with top-level members replaced, by wire name; the receiver is
// unchanged. Pages must be plain pages (gen.ReportPage values or maps). The fixed members cannot
// be replaced.
func (b *Built) With(patch map[string]any) (*Built, error) {
	next := b.Template()
	for key, value := range patch {
		if _, fixed := gen.TemplateConstants[key]; fixed {
			return nil, fmt.Errorf("builder: the fixed member %q cannot be replaced", key)
		}
		tree, err := toTree(value)
		if err != nil {
			return nil, err
		}
		if tree == nil {
			delete(next, key)
		} else {
			next[key] = tree
		}
	}

	return &Built{template: next}, nil
}

// Define builds a report template.
//
// It writes the fixed members, defaults the target to paper when t.Target is nil, proposes
// identifiers the author left out, sizes the pages written with [gen.LabelPage] and
// [gen.ReceiptPage] from the target, and drops members that are unset. It does not rename a
// member, nest differently from the wire, or invent a member.
//
// A page written with gen.LabelPage or gen.ReceiptPage takes its size from the report's target.
// A size the author states anyway is refused, not overridden (two sources for one number can only
// disagree), and so is a page that does not fit its target. The refusal is a
// *reportclient.ReportError with the code ECLIENT_CONFIG that names the problem.
func Define(t gen.ReportTemplate) (*Built, error) {
	if t.Pages == nil {
		return nil, errors.New("builder: a report needs pages (an empty list is allowed)")
	}
	tree, err := toTree(t)
	if err != nil {
		return nil, err
	}
	template, ok := tree.(map[string]any)
	if !ok {
		return nil, errors.New("builder: the template did not marshal to an object")
	}
	if _, has := template["target"]; !has {
		template["target"] = map[string]any{"kind": "paper"}
	}
	pages, _ := template["pages"].([]any)
	if pages == nil {
		pages = []any{}
	}
	written := map[string]bool{}
	for _, page := range pages {
		if id, ok := nodeID(page); ok {
			written[id] = true
		}
	}
	pageScope := NewIdentifierScope(written)
	for index, page := range pages {
		node, ok := page.(map[string]any)
		if !ok {
			return nil, errors.New("builder: a page did not marshal to an object")
		}
		used := map[string]bool{}
		collectIDs(node, "page", used)
		_, hasID := nodeID(node)
		if err := materialise(node, "page", NewIdentifierScope(used)); err != nil {
			return nil, err
		}
		if err := sizeFromTarget(t.Pages[index], node, t.Target, template["target"]); err != nil {
			return nil, err
		}
		if !hasID {
			node["id"] = pageScope.Next("page")
		}
	}
	template["pages"] = pages

	return &Built{template: template}, nil
}

// toTree marshals a value and reads it back as a generic JSON tree, dropping nulls: JSON null is
// not a value the template accepts, so an unset member is simply absent.
func toTree(value any) (any, error) {
	raw, err := json.Marshal(value)
	if err != nil {
		return nil, fmt.Errorf("builder: %w", err)
	}
	decoder := json.NewDecoder(bytes.NewReader(raw))
	decoder.UseNumber()
	var tree any
	if err := decoder.Decode(&tree); err != nil {
		return nil, fmt.Errorf("builder: %w", err)
	}

	return dropNulls(tree), nil
}

func dropNulls(value any) any {
	switch v := value.(type) {
	case map[string]any:
		for key, item := range v {
			if item == nil {
				delete(v, key)
			} else {
				v[key] = dropNulls(item)
			}
		}

		return v
	case []any:
		for i, item := range v {
			v[i] = dropNulls(item)
		}

		return v
	default:
		return value
	}
}

func copyTree(value any) any {
	switch v := value.(type) {
	case map[string]any:
		out := make(map[string]any, len(v))
		for key, item := range v {
			out[key] = copyTree(item)
		}

		return out
	case []any:
		out := make([]any, len(v))
		for i, item := range v {
			out[i] = copyTree(item)
		}

		return out
	default:
		return value
	}
}

func nodeID(node any) (string, bool) {
	m, ok := node.(map[string]any)
	if !ok {
		return "", false
	}
	id, ok := m["id"].(string)

	return id, ok
}

// collectIDs gathers the identifiers the author wrote in a block tree.
func collectIDs(node map[string]any, block string, into map[string]bool) {
	if id, ok := nodeID(node); ok {
		into[id] = true
	}
	for _, child := range gen.Blocks[block].Children {
		items, _ := node[child.Member].([]any)
		for _, item := range items {
			if m, ok := item.(map[string]any); ok {
				collectIDs(m, child.Child, into)
			}
		}
	}
}

// materialise proposes identifiers in a block tree, in document order.
func materialise(node map[string]any, block string, scope *IdentifierScope) error {
	info := gen.Blocks[block]
	if _, ok := nodeID(node); !ok {
		prefix := info.IDPrefix
		if prefix == "kind" {
			kind, _ := node["kind"].(string)
			if kind == "" {
				return fmt.Errorf("builder: a %s without a kind cannot take a proposed identifier", block)
			}
			prefix = kind
		}
		node["id"] = scope.Next(prefix)
	}
	for _, child := range info.Children {
		items, _ := node[child.Member].([]any)
		for _, item := range items {
			m, ok := item.(map[string]any)
			if !ok {
				return fmt.Errorf("builder: a %s in %s did not marshal to an object", child.Child, child.Member)
			}
			if err := materialise(m, child.Child, scope); err != nil {
				return err
			}
		}
	}

	return nil
}
