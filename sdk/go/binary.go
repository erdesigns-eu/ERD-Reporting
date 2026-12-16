// SPDX-License-Identifier: Apache-2.0

package reportclient

import (
	"bytes"
	"context"
	"errors"
	"os/exec"
	"strconv"
	"strings"
	"time"
)

// renderBinary runs the renderer once: the request on stdin, the result line and document on
// stdout, a diagnostic on stderr with a non-zero exit.
func renderBinary(renderer string, payload []byte, timeout time.Duration) (*Result, error) {
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()

	command := exec.CommandContext(ctx, renderer)
	command.Stdin = bytes.NewReader(payload)
	var stdout, stderr bytes.Buffer
	command.Stdout = &stdout
	command.Stderr = &stderr

	err := command.Run()
	if ctx.Err() == context.DeadlineExceeded {
		return nil, connection("the renderer did not answer within %s", timeout)
	}

	if err != nil {
		exitCode := 1
		var exitError *exec.ExitError
		if errors.As(err, &exitError) {
			exitCode = exitError.ExitCode()
		} else {
			return nil, connection("the renderer did not start: %v", err)
		}
		diagnostic := ParseDiagnostic(stderr.String())
		if diagnostic == nil {
			diagnostic = ParseDiagnostic(stdout.String())
		}
		code := memberString(diagnostic, "code")
		detail := memberString(diagnostic, "detail")
		if code == "" {
			code = "ERENDERER"
		}
		if detail == "" {
			detail = strings.TrimSpace(stderr.String())
			if detail == "" {
				detail = "the renderer failed with exit code " + strconv.Itoa(exitCode)
			}
		}
		if len(detail) > 500 {
			detail = detail[:500]
		}
		status := StatusForExit(exitCode)
		return nil, &ReportError{
			Code:      code,
			Message:   detail,
			Status:    intPtr(status),
			ExitCode:  intPtr(exitCode),
			Pointer:   memberString(diagnostic, "pointer"),
			Detail:    detail,
			RequestID: memberString(diagnostic, "request_id"),
			Retryable: exitCode == 1 || exitCode == 6,
		}
	}

	line, values, document, err := DecodeStdout(stdout.Bytes())
	if err != nil {
		return nil, err
	}
	return resultFrom(line, values, document, "binary"), nil
}
