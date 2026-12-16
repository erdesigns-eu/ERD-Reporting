namespace ERDesigns.ReportClient;

/// <summary>
/// One error type for all three transports. <see cref="Code"/> is the stable part: the engine's
/// diagnostic code, the service's <c>error.code</c>, or a client code for something the client
/// refused before sending. <see cref="Exception.Message"/> is for people.
/// </summary>
public class ReportException : Exception
{
    public ReportException(
        string code,
        string message,
        int? status = null,
        int? exitCode = null,
        string? pointer = null,
        string? detail = null,
        string? requestId = null,
        bool retryable = false)
        : base(message)
    {
        Code = code;
        Status = status;
        ExitCode = exitCode;
        Pointer = pointer;
        Detail = detail;
        RequestId = requestId;
        Retryable = retryable;
    }

    public string Code { get; }
    public int? Status { get; }
    public int? ExitCode { get; }
    public string? Pointer { get; }
    public string? Detail { get; }
    public string? RequestId { get; }
    public bool Retryable { get; }
}

/// <summary>The client cannot use this configuration at all (bad mode, missing template, ...).</summary>
public sealed class ClientConfigException : ReportException
{
    public ClientConfigException(string message) : base("ECLIENT_CONFIG", message)
    {
    }
}

/// <summary>The request asks for something this transport cannot do. Nothing was sent.</summary>
public sealed class UnsupportedCapabilityException : ReportException
{
    public UnsupportedCapabilityException(string capability, string message, string mode)
        : base("ECLIENT_UNSUPPORTED", $"{message} (transport: {mode})")
    {
        Capability = capability;
    }

    public string Capability { get; }
}

/// <summary>The transport never reached the engine: DNS, refused connection, spawn failure, timeout.</summary>
public sealed class ConnectionException : ReportException
{
    public ConnectionException(string message)
        : base("ECLIENT_CONNECTION", message, retryable: true)
    {
    }
}
