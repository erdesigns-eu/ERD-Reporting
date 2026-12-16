#!/usr/bin/env bash
# Compiles the Java SDK and this demo into a temporary folder and starts the demo server.
#
#   bash examples/java/run.sh
set -euo pipefail

cd "$(dirname "$0")"

classes="/tmp/erd-reporting-java-classes"
rm -rf "$classes"
mkdir -p "$classes"
javac -encoding UTF-8 --release 21 -d "$classes" \
  $(find ../../sdk/java/src/main/java -name '*.java') \
  ErdReportingDemo.java
exec java -cp "$classes" ErdReportingDemo
