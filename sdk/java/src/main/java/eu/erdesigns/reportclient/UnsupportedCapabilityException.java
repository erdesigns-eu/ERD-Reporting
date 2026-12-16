// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

/** The request asks for something this transport cannot do. Nothing was sent. */
public final class UnsupportedCapabilityException extends ReportException {
    private static final long serialVersionUID = 1L;

    private final String capability;

    public UnsupportedCapabilityException(String capability, String message, String mode) {
        super("ECLIENT_UNSUPPORTED", message + " (transport: " + mode + ")");
        this.capability = capability;
    }

    public String capability() {
        return capability;
    }
}
