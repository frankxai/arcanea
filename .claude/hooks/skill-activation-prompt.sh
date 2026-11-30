#!/bin/bash
set -e

# Resolve script relative to this hook's own directory (avoid global hooks dir)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cat | npx tsx "$SCRIPT_DIR/skill-activation-prompt.ts"
