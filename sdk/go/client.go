// SPDX-License-Identifier: Apache-2.0

package reportclient

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"net/http"
	"os"
	"strconv"
	"sync"
	"sync/atomic"
	"time"
)

// ConcurrencyInfo is the pool the server reports, or what the client resolved for itself.
type ConcurrencyInfo struct {
	Max      int
	InFlight *int
	Queued   *int
}

// Health is what the transport answers about itself.
type Health struct {
	Mode            string
	Status          string
	Protocol        int
	Version         string
	Licensed        *bool
	License         map[string]any
	Formats         []string
	Concurrency     ConcurrencyInfo
	SigningProfiles bool
	JSONRender      bool
	Idempotency     bool
}

// Capabilities is the shape every client answers, so callers can ask without knowing the mode.
type Capabilities struct {
	Mode          string
	Protocol      int
	Formats       []string
	TemplatesByID bool
	Idempotency   bool
	JSONRender    bool
	Streaming     bool
	Usage         bool
	// Signing is "paths" on the binary (a profile resolves to local PEM paths) and "profile"
	// on the HTTP transports, which resolve the name on the host; "none" when nothing can sign.
	Signing         string
	SigningProfiles bool
	MaxConcurrency  int
	Version         *string
	Licensed        *bool
}

// JobState is a job's answer: still running, or its result.
type JobState struct {
	Running bool
	Result  *Result
}

// Options configures a client. The transport follows from what is set: BaseURL with APIKey is
// Cloud, BaseURL alone is a container, RendererPath is the local binary; Mode pins it.
type Options struct {
	BaseURL      string
	APIKey       string
	RendererPath string
	Mode         string

	Timeout        time.Duration
	MaxConcurrency *int
	Retries        int
	RetryDelay     time.Duration

	SigningProfiles map[string]json.RawMessage
	FontsPath       string
	ResourcesPath   string
}

// Client is one transport, with the same six calls whatever the mode.
type Client struct {
	mode     string
	http     *httpTransport
	renderer string
	host     Host
	timeout  time.Duration
	retries  int
	delay    time.Duration
	maxLimit *int

	mu    sync.Mutex
	limit int
	caps  *Capabilities
	slots chan struct{}
}

// New builds a client.
func New(options Options) (*Client, error) {
	mode := options.Mode
	if mode == "" {
		switch {
		case options.RendererPath != "":
			mode = "binary"
		case options.BaseURL != "" && options.APIKey != "":
			mode = "cloud"
		case options.BaseURL != "":
			mode = "container"
		default:
			mode = "binary"
		}
	}

	client := &Client{
		mode:     mode,
		timeout:  options.Timeout,
		retries:  options.Retries,
		delay:    options.RetryDelay,
		maxLimit: options.MaxConcurrency,
		host: Host{
			FontsPath:       options.FontsPath,
			ResourcesPath:   options.ResourcesPath,
			SigningProfiles: options.SigningProfiles,
		},
	}
	if client.timeout == 0 {
		client.timeout = 60 * time.Second
	}
	if client.delay == 0 {
		client.delay = 200 * time.Millisecond
	}

	switch mode {
	case "cloud", "container":
		if options.BaseURL == "" {
			return nil, clientConfig("a %s client needs a base URL", mode)
		}
		if mode == "cloud" && options.APIKey == "" {
			return nil, clientConfig("a Cloud client needs an API key")
		}
		client.http = &httpTransport{
			client:  &http.Client{Timeout: client.timeout},
			baseURL: options.BaseURL,
			apiKey:  options.APIKey,
			cloud:   mode == "cloud",
		}
	case "binary":
		client.renderer = options.RendererPath
		if client.renderer == "" {
			client.renderer = "erd-report-render"
		}
	default:
		return nil, clientConfig("unknown transport %q; pick cloud, container or binary", mode)
	}
	return client, nil
}

// FromEnv builds a client from ERD_REPORT_URL, ERD_REPORT_API_KEY and ERD_REPORT_RENDERER.
func FromEnv() (*Client, error) {
	return New(Options{
		BaseURL:      os.Getenv("ERD_REPORT_URL"),
		APIKey:       os.Getenv("ERD_REPORT_API_KEY"),
		RendererPath: os.Getenv("ERD_REPORT_RENDERER"),
	})
}

// Mode is the chosen transport.
func (c *Client) Mode() string { return c.mode }

// MaxConcurrency is the pool the client resolved: 1 until the first render asks the server.
func (c *Client) MaxConcurrency() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	// The pool is the one a render resolved; before the first render (or after only asking for
	// the capabilities) it is the pool the transport advertises.
	if c.limit > 0 {
		return c.limit
	}
	if c.caps != nil && c.caps.MaxConcurrency > 0 {
		return c.caps.MaxConcurrency
	}
	if c.mode == "binary" && c.maxLimit != nil {
		return *c.maxLimit
	}
	return 1
}

// Render renders one document.
func (c *Client) Render(request Request) (*Result, error) {
	prepared, timeout, retries, err := c.prepare(request)
	if err != nil {
		return nil, err
	}
	if err := c.ensureLimit(); err != nil {
		return nil, err
	}
	c.acquire()
	defer c.release()
	return c.execute(prepared, timeout, retries)
}

// RenderMany keeps request order. The first failure stops new renders; results after it are nil
// and the error is the first one, as in every other client.
func (c *Client) RenderMany(requests []Request, concurrency *int) ([]*Result, error) {
	if len(requests) == 0 {
		return []*Result{}, nil
	}
	prepared := make([]Request, len(requests))
	timeouts := make([]time.Duration, len(requests))
	retries := make([]int, len(requests))
	for index, request := range requests {
		value, timeout, retryCount, err := c.prepare(request)
		if err != nil {
			return nil, err
		}
		prepared[index], timeouts[index], retries[index] = value, timeout, retryCount
	}
	if err := c.ensureLimit(); err != nil {
		return nil, err
	}

	workers := c.MaxConcurrency()
	if c.mode == "binary" {
		workers = 1
		if c.maxLimit != nil {
			workers = *c.maxLimit
		}
	}
	if concurrency != nil {
		workers = *concurrency
	}
	if workers < 1 {
		return nil, clientConfig("concurrency must be at least 1")
	}
	if workers > len(requests) {
		workers = len(requests)
	}

	results := make([]*Result, len(requests))
	var next int64
	var mu sync.Mutex
	var firstError error
	var wait sync.WaitGroup

	for worker := 0; worker < workers; worker++ {
		wait.Add(1)
		go func() {
			defer wait.Done()
			for {
				index := int(atomic.AddInt64(&next, 1)) - 1
				if index >= len(requests) {
					return
				}
				mu.Lock()
				stopped := firstError != nil
				mu.Unlock()
				if stopped {
					return
				}
				result, err := c.execute(prepared[index], timeouts[index], retries[index])
				if err != nil {
					mu.Lock()
					if firstError == nil {
						firstError = err
					}
					mu.Unlock()
					return
				}
				results[index] = result
			}
		}()
	}
	wait.Wait()
	if firstError != nil {
		return nil, firstError
	}
	return results, nil
}

// RenderStream opens the document and answers metadata before the first byte.
func (c *Client) RenderStream(request Request) (*Stream, error) {
	prepared, timeout, _, err := c.prepare(request)
	if err != nil {
		return nil, err
	}
	if c.mode == "binary" {
		return nil, unsupported("renderStream", "a process hands back one document, not a stream", c.mode)
	}
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	response, err := c.http.open(ctx, prepared, prepared.IdempotencyKey)
	if err != nil {
		cancel()
		return nil, err
	}
	format := prepared.formatName()
	line, values := streamLine(response.Header, format)
	stream := &Stream{
		Metadata: streamMetadata(response.Header, format, c.mode),
		Body:     &cancelingBody{body: response.Body, cancel: cancel},
		line:     line,
		values:   values,
		format:   format,
		mode:     c.mode,
	}
	return stream, nil
}

// RenderToFile renders and writes in one call.
func (c *Client) RenderToFile(path string, request Request) (*Result, error) {
	result, err := c.Render(request)
	if err != nil {
		return nil, err
	}
	if err := result.Save(path); err != nil {
		return nil, err
	}
	return result, nil
}

// RenderAsync submits a job and answers its id.
func (c *Client) RenderAsync(request Request) (string, error) {
	prepared, timeout, _, err := c.prepare(request)
	if err != nil {
		return "", err
	}
	if c.mode == "binary" {
		return "", unsupported("renderAsync", "a process is synchronous; there is no job to submit", c.mode)
	}
	payload, err := Encode(prepared, c.host, c.mode)
	if err != nil {
		return "", err
	}
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()
	answer, err := c.http.postBytes(ctx, "/v1/jobs", payload)
	if err != nil {
		return "", err
	}
	var job struct {
		ID string `json:"id"`
	}
	if err := json.Unmarshal(answer, &job); err != nil || job.ID == "" {
		return "", clientConfig("the service accepted the job without an id")
	}
	return job.ID, nil
}

// Job asks a job's state: running, or its result.
func (c *Client) Job(id string) (*JobState, error) {
	if c.mode == "binary" {
		return nil, unsupported("job", "a process is synchronous; there are no jobs", c.mode)
	}
	ctx, cancel := context.WithTimeout(context.Background(), c.timeout)
	defer cancel()
	status, answer, header, err := c.http.get(ctx, "/v1/jobs/"+id)
	if err != nil {
		return nil, err
	}
	if status == 202 {
		return &JobState{Running: true}, nil
	}
	if status < 200 || status > 299 {
		return nil, c.http.errorFor(status, header, answer)
	}
	result, err := resultFromResponse(header, answer, c.mode, "")
	if err != nil {
		return nil, err
	}
	return &JobState{Result: result}, nil
}

// Health asks the transport what it can do.
func (c *Client) Health() (*Health, error) {
	if c.mode == "binary" {
		max := 1
		if c.maxLimit != nil {
			max = *c.maxLimit
		}
		return &Health{
			Mode:            "binary",
			Status:          "ok",
			Protocol:        ProtocolVersion,
			Formats:         Formats,
			Concurrency:     ConcurrencyInfo{Max: max},
			SigningProfiles: len(c.host.SigningProfiles) > 0,
			JSONRender:      false,
			Idempotency:     false,
		}, nil
	}

	ctx, cancel := context.WithTimeout(context.Background(), c.timeout)
	defer cancel()
	// The container serves health at its root; Cloud serves /v1/health.
	path := "/v1/health"
	if c.mode == "container" {
		path = "/"
	}
	status, answer, header, err := c.http.get(ctx, path)
	if err != nil {
		return nil, err
	}
	if status < 200 || status > 299 {
		return nil, c.http.errorFor(status, header, answer)
	}

	var raw struct {
		Status          string          `json:"status"`
		Protocol        int             `json:"protocol"`
		Version         string          `json:"version"`
		Licensed        *bool           `json:"licensed"`
		Formats         []string        `json:"formats"`
		Concurrency     json.RawMessage `json:"concurrency"`
		License         json.RawMessage `json:"license"`
		SigningProfiles *bool           `json:"signingProfiles"`
		JSONRender      *bool           `json:"jsonRender"`
		Idempotency     *bool           `json:"idempotency"`
	}
	if err := json.Unmarshal(answer, &raw); err != nil {
		return nil, clientConfig("the health answer is not JSON: %v", err)
	}
	health := &Health{
		Mode:     c.mode,
		Status:   raw.Status,
		Protocol: raw.Protocol,
		Version:  raw.Version,
		Licensed: raw.Licensed,
		Formats:  raw.Formats,
	}
	if health.Protocol == 0 {
		health.Protocol = ProtocolVersion
	}
	if len(raw.License) > 0 {
		license := map[string]any{}
		if json.Unmarshal(raw.License, &license) == nil {
			health.License = license
		}
	}
	health.Concurrency = concurrencyInfo(raw.Concurrency)
	if raw.SigningProfiles != nil {
		health.SigningProfiles = *raw.SigningProfiles
	}
	if raw.JSONRender != nil {
		health.JSONRender = *raw.JSONRender
	}
	if raw.Idempotency != nil {
		health.Idempotency = *raw.Idempotency
	}
	return health, nil
}

// Capabilities is Health in the shape all six clients share.
func (c *Client) Capabilities() (*Capabilities, error) {
	c.mu.Lock()
	cached := c.caps
	c.mu.Unlock()
	if cached != nil {
		return cached, nil
	}
	health, err := c.Health()
	if err != nil {
		return nil, err
	}
	formats := health.Formats
	if len(formats) == 0 {
		formats = Formats
	}
	capabilities := &Capabilities{
		Mode:            c.mode,
		Protocol:        health.Protocol,
		Formats:         formats,
		TemplatesByID:   c.mode == "cloud",
		Streaming:       c.mode != "binary",
		Usage:           c.mode == "cloud",
		SigningProfiles: health.SigningProfiles,
		Version:         textPtr(health.Version),
		Licensed:        health.Licensed,
	}
	if c.mode == "binary" {
		capabilities.Signing = "paths"
		capabilities.SigningProfiles = true
		capabilities.MaxConcurrency = 1
		if c.maxLimit != nil {
			capabilities.MaxConcurrency = *c.maxLimit
		}
	} else {
		capabilities.Signing = "profile"
		capabilities.Idempotency = c.mode == "cloud" || health.Idempotency
		capabilities.JSONRender = c.mode == "container" && health.JSONRender
		if c.mode == "cloud" {
			capabilities.SigningProfiles = true
		}
		capabilities.MaxConcurrency = health.Concurrency.Max
		if capabilities.MaxConcurrency < 1 {
			if c.mode == "cloud" {
				capabilities.MaxConcurrency = 8
			} else {
				capabilities.MaxConcurrency = 1
			}
		}
	}
	c.mu.Lock()
	c.caps = capabilities
	c.mu.Unlock()
	return capabilities, nil
}

// ---------------------------------------------------------------- internals

func (c *Client) prepare(request Request) (Request, time.Duration, int, error) {
	timeout := c.timeout
	if request.TimeoutMS != nil {
		if *request.TimeoutMS <= 0 {
			return request, 0, 0, clientConfig("timeoutMS must be positive")
		}
		timeout = time.Duration(*request.TimeoutMS) * time.Millisecond
	}
	retries := c.retries
	if request.MaxRetries != nil {
		if *request.MaxRetries < 0 {
			return request, 0, 0, clientConfig("maxRetries must not be negative")
		}
		retries = *request.MaxRetries
	}

	if c.mode == "binary" && request.IdempotencyKey != "" {
		return request, 0, 0, unsupported("idempotencyKey", "a process has nothing to deduplicate", c.mode)
	}
	if c.mode == "binary" && request.MaxRetries != nil {
		return request, 0, 0, unsupported("maxRetries", "a process run is not retried", c.mode)
	}
	if request.TemplateID != "" && c.mode != "cloud" {
		return request, 0, 0, unsupported("templateId", "only the Cloud transport stores templates", c.mode)
	}
	if request.TemplateID != "" && len(request.Template) > 0 {
		return request, 0, 0, clientConfig("send a template or a templateId, not both")
	}
	if request.SigningProfile != "" && c.mode == "container" {
		capabilities, err := c.Capabilities()
		if err != nil {
			return request, 0, 0, err
		}
		if capabilities.Signing != "profile" {
			return request, 0, 0, unsupported("signingProfile",
				"the installed server does not advertise signing profiles", c.mode)
		}
	}
	return request, timeout, retries, nil
}

func (c *Client) execute(request Request, timeout time.Duration, retries int) (*Result, error) {
	if c.mode == "binary" {
		payload, err := Encode(request, c.host, c.mode)
		if err != nil {
			return nil, err
		}
		return renderBinary(c.renderer, payload, timeout)
	}
	return c.send(request, timeout, retries)
}

func (c *Client) send(request Request, timeout time.Duration, retries int) (*Result, error) {
	key := request.IdempotencyKey
	if key == "" && retries > 0 {
		key = retryKey()
	}
	for attempt := 0; ; attempt++ {
		ctx, cancel := context.WithTimeout(context.Background(), timeout)
		result, err := c.http.send(ctx, request, key)
		cancel()
		if err == nil {
			return result, nil
		}
		var report *ReportError
		if !errors.As(err, &report) || !report.Retryable || attempt >= retries {
			return nil, err
		}
		select {
		case <-time.After(c.delay * time.Duration(attempt+1)):
		case <-time.After(timeout):
			return nil, err
		}
	}
}

func (c *Client) ensureLimit() error {
	c.mu.Lock()
	if c.slots != nil {
		c.mu.Unlock()
		return nil
	}
	mode, maxLimit := c.mode, c.maxLimit
	c.mu.Unlock()

	limit := 1
	if mode == "binary" {
		if maxLimit != nil {
			limit = *maxLimit
		}
	} else {
		capabilities, err := c.Capabilities()
		if err != nil {
			return err
		}
		limit = capabilities.MaxConcurrency
		if limit < 1 {
			limit = 1
		}
	}
	if maxLimit != nil {
		limit = *maxLimit
	}
	if limit < 1 {
		return clientConfig("maxConcurrency must be at least 1")
	}

	c.mu.Lock()
	defer c.mu.Unlock()
	if c.slots == nil {
		c.limit = limit
		c.slots = make(chan struct{}, limit)
	}
	return nil
}

func (c *Client) acquire() {
	c.mu.Lock()
	slots := c.slots
	c.mu.Unlock()
	if slots != nil {
		slots <- struct{}{}
	}
}

func (c *Client) release() {
	c.mu.Lock()
	slots := c.slots
	c.mu.Unlock()
	if slots != nil {
		<-slots
	}
}

func textPtr(value string) *string {
	if value == "" {
		return nil
	}
	return &value
}

func retryKey() string {
	buffer := make([]byte, 16)
	if _, err := rand.Read(buffer); err != nil {
		return "erd-retry-" + strconv.FormatInt(time.Now().UnixNano(), 16)
	}
	return "erd-retry-" + hex.EncodeToString(buffer)
}
