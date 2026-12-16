// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

/** The client cannot use this configuration at all (bad mode, missing template, ...). */
public final class ClientConfigException extends ReportException {
    private static final long serialVersionUID = 1L;

    public ClientConfigException(String message) {
        super("ECLIENT_CONFIG", message);
    }
}
