# ERD Report Server 1.3.0

This folder holds the release files of the report server container. The demo compose files build
`erd-report-server:1.3.0` from this folder on the first start, so cloning this repo is enough.

| File | What it is |
|---|---|
| `Dockerfile` | Builds the `FROM scratch` image and picks the binary for the build platform. |
| `erd-report-server-amd64` | The static `linux/amd64` binary from the 1.3.0 release. |
| `erd-report-server-arm64` | The static `linux/arm64` binary from the 1.3.0 release. |
| `erd-report-server-amd64.provenance`, `erd-report-server-arm64.provenance` | Build provenance and SHA-256 of each binary. |
| `fonts/` | The shipped font set (`fonts/index.json` and the families). |
| `resources/` | An empty host-resources directory templates may name. |
| `ca-certificates.crt` | The CA bundle for PDF time-stamp requests over TLS. |
| `LICENCE.md`, `LICENSE`, `NOTICE.txt`, `THIRD-PARTY-NOTICES.md`, `licences/` | The licence terms and third-party notices that come with the release. |

The image is built by `docker compose up -d` in any `examples/<language>/` folder. To build and run
it by itself:

```bash
docker build -t erd-report-server:1.3.0 report-server
docker run --rm -p 8080:8080 erd-report-server:1.3.0
curl -sS http://127.0.0.1:8080/
```

Without a licence the container runs in evaluation and says so in its log. Pass a signed token as
`ERD_REPORT_LICENSE` or mount a file and set `ERD_REPORT_LICENSE_FILE`.
