#!/bin/sh
# CF build: install pinned Deno, gate, build. Non-zero exit skips deploy.
set -eu

cd "$(dirname "$0")/.."

DENO_VERSION="$(tr -d '[:space:]' < .dvmrc)"
DENO_INSTALL="${DENO_INSTALL:-$HOME/.deno}"
export DENO_INSTALL
PATH="$DENO_INSTALL/bin:$PATH"

# Skip download if already installed
if ! deno --version 2>/dev/null | grep -q "^deno $DENO_VERSION "; then
  curl -fsSL https://deno.land/install.sh | sh -s -- "v$DENO_VERSION" --no-modify-path
fi
deno --version

deno install --frozen
deno task check
deno task build
