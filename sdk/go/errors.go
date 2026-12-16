// SPDX-License-Identifier: Apache-2.0

package reportclient

import "fmt"

// ReportError is the one error type of all three transports. Code is the stable part: the
// engine's diagnostic code, the service's error.code, or a client code for something the client
// refused before sending. The message is for people.
type ReportError struct {
	Code      string
	Message   string
	Status    *int
	ExitCode  *int
	Pointer   string
	Detail    string
	RequestID string
	Retryable bool

	// Capability is set on an ECLIENT_UNSUPPORTED refusal: what the transport cannot do.
	Capability string
}

func (e *ReportError) Error() string { return e.Message }

func clientConfig(format string, args ...any) *ReportError {
	return &ReportError{Code: "ECLIENT_CONFIG", Message: fmt.Sprintf(format, args...)}
}

func unsupported(capability, message, mode string) *ReportError {
	return &ReportError{
		Code:       "ECLIENT_UNSUPPORTED",
		Message:    message + " (transport: " + mode + ")",
		Capability: capability,
	}
}

func connection(message string, args ...any) *ReportError {
	return &ReportError{Code: "ECLIENT_CONNECTION", Message: fmt.Sprintf(message, args...), Retryable: true}
}

func intPtr(value int) *int { return &value }
