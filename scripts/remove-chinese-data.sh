#!/usr/bin/env bash
# AngreziKeys IELTS-only cleanup: run inside local clone, then commit+push.
set -euo pipefail
find public/dicts -type f ! -name 'angrezikeys-ielts*.json' -delete
rm -rf src/locales/zh chapter-texts examples
rm -f src/assets/weChat.jpg src/assets/weChat-group.png src/assets/alipay.jpg src/assets/redBook-code.jpg src/assets/xiaohongshu.svg src/assets/xiaohongshu-outline.svg
echo Done. git add -A, commit, push karo.
