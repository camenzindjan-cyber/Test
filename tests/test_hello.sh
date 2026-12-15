#!/usr/bin/env bash
set -euo pipefail

source "$(dirname "$0")/../src/hello.sh"

actual="$(hello Jan)"
expected="Hallo, Jan!"

if [[ "$actual" != "$expected" ]]; then
  printf 'FEHLER: erwartet "%s", erhalten "%s"\n' "$expected" "$actual" >&2
  exit 1
fi

printf 'OK: Begruessungstest bestanden.\n'
