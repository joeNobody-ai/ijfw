#!/bin/bash
# Installs the smart-ralph plugin marketplace + enables ralph-specum for
# Claude Code on the web sessions on this repo. Runs on every SessionStart;
# idempotent (safe to re-run), non-interactive.
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

SMART_RALPH_DIR="$HOME/.smart-ralph"
REPO_URL="https://github.com/joeNobody-ai/smart-ralph.git"

if [ -d "$SMART_RALPH_DIR/.git" ]; then
  git -C "$SMART_RALPH_DIR" fetch --depth 1 origin >/dev/null 2>&1 || true
  git -C "$SMART_RALPH_DIR" reset --hard origin/HEAD >/dev/null 2>&1 || true
else
  rm -rf "$SMART_RALPH_DIR"
  git clone --depth 1 "$REPO_URL" "$SMART_RALPH_DIR"
fi

node "$CLAUDE_PROJECT_DIR/.claude/hooks/register-smart-ralph.mjs" "$SMART_RALPH_DIR"
