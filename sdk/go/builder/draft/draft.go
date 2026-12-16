// SPDX-License-Identifier: Apache-2.0

// Package draft is the root of every generated draft.
//
// A draft is an immutable record of the members an author has written so far. The generated
// types embed [Draft] and add one setter per property; each setter calls [Draft.With], which
// returns a new draft and leaves the receiver unchanged.
package draft

import "encoding/json"

// Draft is an immutable draft of one block (page, band or element).
type Draft struct {
	block   string
	kind    string
	members map[string]any
}

// New starts a draft.
//
// block is the block name ("page", "band" or "element"), kind the discriminating kind wire
// value ("" for a block with none), members the members written so far, by wire name.
func New(block, kind string, members map[string]any) Draft {
	copied := make(map[string]any, len(members))
	for key, value := range members {
		copied[key] = value
	}

	return Draft{block: block, kind: kind, members: copied}
}

// With returns a copy of the draft with one member replaced; the receiver is unchanged.
func (d Draft) With(key string, value any) Draft {
	members := make(map[string]any, len(d.members)+1)
	for k, v := range d.members {
		members[k] = v
	}
	members[key] = value

	return Draft{block: d.block, kind: d.kind, members: members}
}

// Members returns a copy of the members the author wrote, by wire name.
func (d Draft) Members() map[string]any {
	members := make(map[string]any, len(d.members))
	for key, value := range d.members {
		members[key] = value
	}

	return members
}

// Block returns the block name: "page", "band" or "element".
func (d Draft) Block() string {
	return d.block
}

// Kind returns the discriminating kind wire value, or "" for a block with none.
func (d Draft) Kind() string {
	return d.kind
}

// MarshalJSON writes the members, with the kind when the block has one. Child drafts inside the
// members write themselves the same way.
func (d Draft) MarshalJSON() ([]byte, error) {
	out := make(map[string]any, len(d.members)+1)
	for key, value := range d.members {
		out[key] = value
	}
	if d.kind != "" {
		out["kind"] = d.kind
	}

	return json.Marshal(out)
}
