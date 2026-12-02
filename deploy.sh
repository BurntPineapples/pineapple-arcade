#!/bin/sh
# Deploy to Cloudflare Pages (https://pineapplearcade.pages.dev). Uses portable Node 22 + wrangler in E:\tools.
set -e
cd "$(dirname "$0")"
out=$(mktemp -d)
cp -r index.html search.js games.json sw.js thumbs games ads.txt "$out"
PATH="/e/tools/node-v22.23.5-win-x64:$PATH" /e/tools/wrangler/node_modules/.bin/wrangler pages deploy "$out" \
  --project-name pineapplearcade --branch main --commit-dirty=true
