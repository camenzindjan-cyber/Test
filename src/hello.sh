#!/usr/bin/env bash
set -euo pipefail

hello() {
  local name="${1:-Welt}"
  printf 'Hallo, %s!\n' "$name"
}

if [[ "${BASH_SOURCE[0]}" == "$0" ]]; then
  hello "${1:-Welt}"
fi
