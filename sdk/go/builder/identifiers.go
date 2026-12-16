// SPDX-License-Identifier: Apache-2.0

package builder

import "strconv"

// IdentifierScope proposes identifiers for nodes whose author wrote none, in document order.
type IdentifierScope struct {
	used     map[string]bool
	counters map[string]int
}

// NewIdentifierScope starts a scope. The identifiers in used are the ones the author wrote; they
// are never proposed.
func NewIdentifierScope(used map[string]bool) *IdentifierScope {
	copied := make(map[string]bool, len(used))
	for id := range used {
		copied[id] = true
	}

	return &IdentifierScope{used: copied, counters: map[string]int{}}
}

// Next returns the next free "<prefix>-<n>": an identifier no node of the scope uses.
func (s *IdentifierScope) Next(prefix string) string {
	count := s.counters[prefix]
	var id string
	for {
		count++
		id = prefix + "-" + strconv.Itoa(count)
		if !s.used[id] {
			break
		}
	}
	s.counters[prefix] = count
	s.used[id] = true

	return id
}
