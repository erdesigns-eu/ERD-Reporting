// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

/**
 * One error type for all three transports. {@link #code} is the stable part: the engine's
 * diagnostic code, the service's {@code error.code}, or a client code for something the client
 * refused before sending. The message is for people.
 */
public class ReportException extends RuntimeException {
    private static final long serialVersionUID = 1L;

    private final String code;
    private final Integer status;
    private final Integer exitCode;
    private final String pointer;
    private final String detail;
    private final String requestId;
    private final boolean retryable;

    public ReportException(
            String code,
            String message,
            Integer status,
            Integer exitCode,
            String pointer,
            String detail,
            String requestId,
            boolean retryable) {
        super(message);
        this.code = code;
        this.status = status;
        this.exitCode = exitCode;
        this.pointer = pointer;
        this.detail = detail;
        this.requestId = requestId;
        this.retryable = retryable;
    }

    public ReportException(String code, String message) {
        this(code, message, null, null, null, null, null, false);
    }

    public String code() {
        return code;
    }

    public Integer status() {
        return status;
    }

    public Integer exitCode() {
        return exitCode;
    }

    public String pointer() {
        return pointer;
    }

    public String detail() {
        return detail;
    }

    public String requestId() {
        return requestId;
    }

    public boolean retryable() {
        return retryable;
    }
}
