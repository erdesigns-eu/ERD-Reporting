// SPDX-License-Identifier: Apache-2.0

package reportclient

import (
	"io"
	"sync"
)

// StreamMetadata is what the transport knows before the document's first byte.
type StreamMetadata struct {
	Format      string
	ContentType string
	Mode        string
	Pages       *int
	DurationMS  *int
	RequestID   string
	Target      string
}

// Stream is a document as it arrives. It is consumed once: either range over Chunks or call
// Result, which buffers the rest.
type Stream struct {
	Metadata StreamMetadata
	Body     io.ReadCloser

	line     *ResultLine
	values   map[string]any
	format   string
	mode     string
	consumed bool
	mu       sync.Mutex
	err      error
}

// Chunks is the body as it arrives; the channel closes at the end, and an error is reported by
// Result. Reading chunks makes Result refuse, as in every other client.
func (s *Stream) Chunks() <-chan []byte {
	if s.consumed {
		closed := make(chan []byte)
		close(closed)
		s.setError(clientConfig("a stream is consumed once"))
		return closed
	}
	s.consumed = true
	chunks := make(chan []byte)
	go func() {
		defer close(chunks)
		buffer := make([]byte, 64*1024)
		for {
			read, err := s.Body.Read(buffer)
			if read > 0 {
				chunk := make([]byte, read)
				copy(chunk, buffer[:read])
				chunks <- chunk
			}
			if err == io.EOF {
				return
			}
			if err != nil {
				s.setError(connection("the response broke off: %v", err))
				return
			}
		}
	}()
	return chunks
}

// Result buffers the document into the same shape Render answers.
func (s *Stream) Result() (*Result, error) {
	if s.consumed {
		return nil, clientConfig("a stream is consumed once; call Result before reading its chunks")
	}
	s.consumed = true
	document, err := io.ReadAll(s.Body)
	if err != nil {
		return nil, connection("the response broke off: %v", err)
	}
	line := s.line
	values := s.values
	if line == nil {
		line = &ResultLine{
			Format:      s.Metadata.Format,
			PageCount:   s.Metadata.Pages,
			DurationMS:  s.Metadata.DurationMS,
			Target:      s.Metadata.Target,
			RequestID:   s.Metadata.RequestID,
			OutputBytes: len(document),
		}
	}
	if values == nil {
		values = map[string]any{"format": line.Format}
		if line.PageCount != nil {
			values["page_count"] = *line.PageCount
		}
		if line.DurationMS != nil {
			values["duration_ms"] = *line.DurationMS
		}
		if line.Target != "" {
			values["target"] = line.Target
		}
		if line.RequestID != "" {
			values["request_id"] = line.RequestID
		}
	}
	line.OutputBytes = len(document)
	return resultFrom(*line, values, document, s.mode), nil
}

// Err is the read error Chunks ran into, if any.
func (s *Stream) Err() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.err
}

func (s *Stream) setError(err error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.err == nil {
		s.err = err
	}
}

// Close closes the body.
func (s *Stream) Close() error { return s.Body.Close() }

// cancelingBody stops the request's timeout as soon as the body is closed.
type cancelingBody struct {
	body   io.ReadCloser
	cancel func()
}

func (b *cancelingBody) Read(buffer []byte) (int, error) { return b.body.Read(buffer) }

func (b *cancelingBody) Close() error {
	err := b.body.Close()
	b.cancel()
	return err
}
