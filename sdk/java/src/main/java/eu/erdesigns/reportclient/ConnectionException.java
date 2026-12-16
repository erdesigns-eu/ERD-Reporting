// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

/** The transport never reached the engine: DNS, refused connection, spawn failure, timeout. */
public final class ConnectionException extends ReportException {
    private static final long serialVersionUID = 1L;

    public ConnectionException(String message) {
        super("ECLIENT_CONNECTION", message, null, null, null, null, null, true);
    }
}
