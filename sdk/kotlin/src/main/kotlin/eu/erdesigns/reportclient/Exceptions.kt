// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient

/**
 * One error type for all three transports. [code] is the stable part: the engine's diagnostic
 * code, the service's `error.code`, or a client code for something the client refused before
 * sending. The message is for people.
 */
open class ReportException @JvmOverloads constructor(
    val code: String,
    message: String,
    val status: Int? = null,
    val exitCode: Int? = null,
    val pointer: String? = null,
    val detail: String? = null,
    val requestId: String? = null,
    val retryable: Boolean = false,
) : RuntimeException(message)

/** The client cannot use this configuration at all (bad mode, missing template, ...). */
class ClientConfigException(message: String) : ReportException("ECLIENT_CONFIG", message)

/** The request asks for something this transport cannot do. Nothing was sent. */
class UnsupportedCapabilityException(
    val capability: String,
    message: String,
    mode: String,
) : ReportException("ECLIENT_UNSUPPORTED", message + " (transport: " + mode + ")")

/** The transport never reached the engine: DNS, refused connection, spawn failure, timeout. */
class ConnectionException(message: String) :
    ReportException("ECLIENT_CONNECTION", message, retryable = true)
