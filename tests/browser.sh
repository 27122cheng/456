#!/usr/bin/env bash
# 真實瀏覽器運行檢查：本機起靜態伺服器，用 Chromium 載入網站、完整掃描（以產生的日 K 代替 Yahoo）、逐頁切換、收集 JS 錯誤。
# 需要 Playwright 與 Chromium（雲端環境已預裝）。
set -e
cd "$(dirname "$0")/.."
PORT=${PORT:-8765}
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 1
PORT=$PORT node tests/browser_check.cjs | grep -E '^\[瀏覽器運行\]|"errors"|pageerror|console.error'
