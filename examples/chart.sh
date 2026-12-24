#!/bin/sh
set -eu
: "${ORBITYAO_SANDBOX_KEY:?Set the sandbox key first}"
case "$ORBITYAO_SANDBOX_KEY" in *[![:graph:]]*) exit 2;; esac
printf 'Authorization: Bearer %s\n' "$ORBITYAO_SANDBOX_KEY" |
  curl -q -sS --max-time 20 --fail-with-body -H @- -H 'Content-Type: application/json' \
  --data-binary '{"apiVersion":"v1","mode":"CHART","input":{"local":"2001-03-05T08:00","zone":"Asia/Shanghai","sex":"MALE","query":"2024-01-02T07:15"}}' \
  'https://orbityao-internal-s.tiboresetradar.workers.dev/sandbox/developer/v1/engines/bazi/calculations'
