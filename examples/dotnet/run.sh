#!/usr/bin/env bash
# Builds the .NET SDK and this demo into a temporary folder and starts the demo server.
#
#   bash examples/dotnet/run.sh
set -euo pipefail

cd "$(dirname "$0")"

artifacts="/tmp/erd-reporting-dotnet"
rm -rf "$artifacts"
export DOTNET_CLI_HOME="${DOTNET_CLI_HOME:-/tmp/erd-reporting-dotnet-home}"
export DOTNET_NOLOGO=1
export DOTNET_CLI_TELEMETRY_OPTOUT=1
export DOTNET_CLI_WORKLOAD_UPDATE_NOTIFY_DISABLE=1
export DOTNET_SKIP_FIRST_TIME_EXPERIENCE=1
dotnet publish ErdReportingDemo.csproj -c Release --artifacts-path "$artifacts" \
  -p:UseAppHost=false -p:UseSharedCompilation=false --nologo -v:quiet
dll="$(find "$artifacts/bin" -name 'ErdReportingDemo.dll' -print -quit)"
exec dotnet "$dll"
