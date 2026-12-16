#!/usr/bin/env bash
# Downloads the official Kotlin compiler when it is missing, compiles the Kotlin SDK and this
# demo into a temporary folder, and starts the demo server.
#
#   bash examples/kotlin/run.sh
set -euo pipefail

cd "$(dirname "$0")"

kotlin_version="${KOTLIN_VERSION:-2.4.21}"
if [ -n "${KOTLIN_HOME:-}" ]; then
  kotlin_home="$KOTLIN_HOME"
  toolchain_root="$(dirname "$kotlin_home")"
elif command -v kotlinc >/dev/null 2>&1; then
  kotlin_home="$(dirname "$(dirname "$(readlink -f "$(command -v kotlinc)")")")"
  toolchain_root="$(dirname "$kotlin_home")"
else
  toolchain_root="${TMPDIR:-/tmp}/erd-reporting-kotlin-toolchain"
  kotlin_home="$toolchain_root/kotlinc"
fi

if [ ! -f "$kotlin_home/lib/kotlin-stdlib.jar" ]; then
  echo "Downloading Kotlin compiler $kotlin_version..." >&2
  mkdir -p "$toolchain_root"
  archive="$toolchain_root/kotlin-compiler-$kotlin_version.zip"
  curl -fsSL \
    "https://github.com/JetBrains/kotlin/releases/download/v$kotlin_version/kotlin-compiler-$kotlin_version.zip" \
    -o "$archive"
  rm -rf "$kotlin_home"
  (cd "$toolchain_root" && jar xf "$archive")
  rm -f "$archive"
fi

classes="/tmp/erd-reporting-kotlin-classes"
rm -rf "$classes"
mkdir -p "$classes"
bash "$kotlin_home/bin/kotlinc" -jvm-target 21 \
  -classpath "$kotlin_home/lib/kotlin-stdlib.jar" \
  -d "$classes" \
  $(find ../../sdk/kotlin/src/main/kotlin -name '*.kt') \
  ErdReportingDemo.kt
exec java -cp "$classes:$kotlin_home/lib/kotlin-stdlib.jar" ErdReportingDemoKt
