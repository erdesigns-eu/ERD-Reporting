# Third-party notices

The ERDesigns reporting engine — `erd-report-render`, and the container's `erd-report-server` —
is ERDesigns software that links open-source components. The licence text of every component
bundled in this archive is in `licences/`; the bundled font families each carry their own
`fonts/<family>/LICENSE.txt`.

## Vendored components

| Component | Version | Licence | Licence text |
|---|---|---|---|
| Google Brotli | 1.1.0 | MIT (Brotli licence) | `licences/brotli-LICENSE` |
| c-ares | 1.34.9 | MIT | `licences/c-ares-LICENSE.md` |
| cgif | 0.5.0 | MIT | `licences/cgif-LICENSE` |
| CORE-MATH | 2026-10-15 | MIT | `licences/core-math-LICENSE` |
| musl `fma`/`scalbn` (in CORE-MATH) | musl | MIT | `licences/core-math-LICENSE-musl` |
| DejaVu fonts (embedded faces) | 2.37 | Bitstream Vera + Arev | `licences/dejavu-fonts-LICENSE` |
| libspng | 0.7.4 | BSD-2-Clause | `licences/libspng-LICENSE` |
| libtiff | 4.7.0 | libtiff (BSD-like) | `licences/libtiff-LICENSE` |
| libyaml | 0.2.5 | MIT | `licences/libyaml-LICENSE` |
| miniz | 3.0.2 | MIT | `licences/miniz-LICENSE` |
| Google Skia | m130 | BSD-3-Clause | `licences/skia-LICENSE` |
| libwebp interfaces (via Skia) | 845d5476 | BSD-3-Clause | `licences/skia-codecs-libwebp-COPYING` |
| Wuffs (via Skia) | 0.3.3 | Apache-2.0 | `licences/skia-codecs-wuffs-LICENSE` |
| Zstandard | 1.5.6 | BSD-3-Clause (used under BSD) | `licences/zstd-LICENSE` |

## Build-toolchain components statically linked into the binaries

The binaries are fully static, so these libraries travel inside them as well. They come from the
pinned Alpine 3.19 toolchain that builds the binaries, not from this repository; the version is
the package the build image resolved (OpenSSL and musl also name themselves in the binary).

| Component | Version | Licence | Licence text |
|---|---|---|---|
| OpenSSL | 3.1.8 | Apache-2.0 | `licences/openssl-LICENSE.txt` |
| libcurl | 8.14.1 | curl licence (MIT-like) | `licences/curl-COPYING` |
| nghttp2 | 1.58.0 | MIT | `licences/nghttp2-COPYING` |
| expat | 2.7.3 | MIT | `licences/expat-COPYING` |
| musl libc | 1.2.4 | MIT | `licences/musl-COPYRIGHT` |

## Certificates

The container image is `FROM scratch` over one of those binaries, plus the Mozilla CA bundle
copied from its pinned build stage (Debian's `ca-certificates`), so a PDF time-stamp request can
verify an RFC 3161 authority. The bundle is the Mozilla certificate list, published under the
Mozilla Public License 2.0: `licences/mozilla-ca-bundle-MPL-2.0.txt`.

Every component above ships its licence text in `licences/`, and the packaged archive fails to
build if one of those texts is missing (`scripts/release/licences.txt` is the list,
`scripts/release/copy-licences.sh` stages it).
