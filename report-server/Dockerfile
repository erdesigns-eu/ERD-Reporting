# Copyright (c) 2024-2026 ERDesigns (Ernst Reidinga). All rights reserved.
#
# The runtime image of the self-hosted reporting container: one static musl binary, the shipped
# font set, and nothing else. This is the 1.3.0 release, kept in the repo so the demo runs after a
# clone with no other download or build:
#
#   erd-report-server-amd64  the linux/amd64 binary (fully static)
#   erd-report-server-arm64  the linux/arm64 binary (fully static)
#   fonts/                   fonts/index.json and the shipped families
#   resources/               an empty host-resources directory templates may name
#   ca-certificates.crt      the CA bundle for PDF time-stamp requests over TLS
#
# `FROM scratch` is the point: no libc, no shell, no package manager, nothing to patch, and no
# base image to pull. That is why HEALTHCHECK uses the exec form and the binary has `--health`.
# The CA bundle is the one from the release image, copied into the context so the build stays
# offline.

FROM scratch

# The build platform Docker chose (amd64 or arm64) picks the matching release binary.
ARG TARGETARCH

COPY ca-certificates.crt /etc/ssl/certs/ca-certificates.crt
COPY erd-report-server-${TARGETARCH} /usr/local/bin/erd-report-server
COPY THIRD-PARTY-NOTICES.md /usr/share/doc/erd/THIRD-PARTY-NOTICES.md
COPY licences/ /usr/share/doc/erd/licences/
COPY fonts/ /usr/share/erd-report/fonts/
COPY resources/ /usr/share/erd-report/resources/

# The listener and the host directories the server reads at start (see
# docs/REPORT_SERVER.md). A licence is supplied at run time; none is baked in.
ENV ERD_REPORT_LISTEN=0.0.0.0 \
    ERD_REPORT_PORT=8080 \
    ERD_REPORT_FONTS_DIR=/usr/share/erd-report/fonts \
    ERD_REPORT_RESOURCES_DIR=/usr/share/erd-report/resources

# A numeric user, because a scratch image has no /etc/passwd to name one, and nothing in the
# image is written at run time (no request, template or document ever touches disk).
USER 65532:65532
EXPOSE 8080
STOPSIGNAL SIGTERM
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD ["/usr/local/bin/erd-report-server", "--health"]
ENTRYPOINT ["/usr/local/bin/erd-report-server"]
