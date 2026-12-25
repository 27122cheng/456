#!/usr/bin/env bash
# 跑全部測試：node --check 三支 JS，再逐一執行 tests/*.test.js
set -e
cd "$(dirname "$0")/.."
for f in js/indicators.js js/api.js js/app.js; do node --check "$f"; done
fail=0
node tests/proxy.test.mjs || fail=1
for t in tests/*.test.js; do node tests/run_ob.cjs "$t" 2>/dev/null | grep -E "^\[|FAIL|LOAD ERROR" || fail=1; [ "${PIPESTATUS[0]}" = 0 ] || fail=1; done
exit $fail
