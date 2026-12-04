#!/bin/bash

# Exit on error
set -e

echo "🏗️  Starting build process..."

# Build the site with npm
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed!"
    exit 1
fi

# Check if the build directory exists
BUILD_DIR="./dist"
if [ ! -d "$BUILD_DIR" ]; then
    echo "❌ Build directory not found!"
    exit 1
fi

# Verify AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed!"
    exit 1
fi

# Strip stray .DS_Store files from the build output so they never make it to S3
find "$BUILD_DIR" -name ".DS_Store" -type f -print -delete || true

echo "🚀 Deploying to S3..."

# Pass 1: everything EXCEPT XML/TXT/HTML. Hashed asset bundles and images
# get the 1-year immutable cache.
#
# Astro's _astro/ bundles and the OG PNGs are content-hashed or
# content-addressed, so we can push aggressive caching. Anything not matched
# here falls into pass 2.
aws s3 sync "$BUILD_DIR" s3://roganov.me \
    --delete \
    --exclude "*.DS_Store" \
    --exclude "*.xml" \
    --exclude "*.txt" \
    --exclude "*.html" \
    --exclude "*.md" \
    --exclude ".well-known/*" \
    --exclude "mcp-index.json" \
    --cache-control "max-age=31536000,public,immutable"

echo "📤 Pass 1 (assets) complete"

# Pass 2: HTML pages — medium-lived, revalidate regularly. Uses --delete
# (scoped by include/exclude) so stale HTML pages get pruned when slugs
# are renamed or removed.
aws s3 sync "$BUILD_DIR" s3://roganov.me \
    --delete \
    --exclude "*" \
    --include "*.html" \
    --cache-control "public,max-age=300,must-revalidate"

echo "📤 Pass 2 (HTML) complete"

# Pass 2b: Markdown copies of the pages (served when a request sends
# "Accept: text/markdown") and the agent-discovery files in /.well-known/.
# Same short cache as the HTML they mirror. Content types are set by hand:
# S3 does not guess text/markdown reliably, and api-catalog has no extension.
aws s3 sync "$BUILD_DIR" s3://roganov.me \
    --delete \
    --exclude "*" \
    --include "*.md" \
    --content-type "text/markdown; charset=utf-8" \
    --cache-control "public,max-age=300,must-revalidate"

aws s3 sync "$BUILD_DIR" s3://roganov.me \
    --delete \
    --exclude "*" \
    --include ".well-known/*.json" \
    --include "mcp-index.json" \
    --content-type "application/json; charset=utf-8" \
    --cache-control "public,max-age=300,must-revalidate"

aws s3 cp "$BUILD_DIR/.well-known/api-catalog" s3://roganov.me/.well-known/api-catalog \
    --content-type "application/linkset+json; charset=utf-8" \
    --cache-control "public,max-age=300,must-revalidate"

echo "📤 Pass 2b (Markdown + .well-known) complete"

# Pass 3: XML feeds, sitemap, robots.txt — no-cache so crawlers always see
# the freshest version.
aws s3 sync "$BUILD_DIR" s3://roganov.me \
    --exclude "*" \
    --include "*.xml" \
    --include "*.txt" \
    --cache-control "no-cache"

echo "📤 Pass 3 (feeds + robots) complete"

# One-shot cleanup: remove stale objects that predate the Astro rebuild and
# are excluded from the sync --delete globs above.
aws s3 rm s3://roganov.me/sitemap.xml 2>/dev/null || true

echo "🧹 Stale-object cleanup complete"

# CloudFront fronts the bucket since 2026-06: invalidate the edge cache so
# the new deploy is visible immediately instead of after the HTML TTL.
CF_DISTRIBUTION_ID="E5720VQKHG550"
echo "🌀 Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id "$CF_DISTRIBUTION_ID" \
    --paths "/*" --query 'Invalidation.{Id:Id,Status:Status}' --output text || true

# IndexNow: push the current URL list to search engines (Bing, Yandex, Seznam,
# Naver share the endpoint) instead of waiting for them to re-crawl. The key
# file lives in public/ and is already synced by the passes above.
INDEXNOW_KEY="b4d8841175aeeb7bf15c79a063402f80"
if [ -f "$BUILD_DIR/sitemap-0.xml" ]; then
    echo "📡 Submitting URLs to IndexNow..."
    INDEXNOW_STATUS=$(grep -o '<loc>[^<]*</loc>' "$BUILD_DIR/sitemap-0.xml" \
        | sed -e 's/<loc>//' -e 's,</loc>,,' \
        | INDEXNOW_KEY="$INDEXNOW_KEY" python3 -c '
import json, os, sys
urls = [line.strip() for line in sys.stdin if line.strip()]
key = os.environ["INDEXNOW_KEY"]
print(json.dumps({
    "host": "roganov.me",
    "key": key,
    "keyLocation": f"https://roganov.me/{key}.txt",
    "urlList": urls,
}))' \
        | curl -s -o /dev/null -w "%{http_code}" -X POST "https://api.indexnow.org/indexnow" \
            -H "Content-Type: application/json; charset=utf-8" \
            --data-binary @-) || INDEXNOW_STATUS="failed"
    echo "📡 IndexNow response: $INDEXNOW_STATUS (200/202 = accepted)"
else
    echo "⚠️  sitemap-0.xml not found, skipping IndexNow ping"
fi

# Final listing
echo "📁 Contents of S3 bucket:"
aws s3 ls s3://roganov.me --recursive | tail -20

echo "✅ Deployment successful!"
echo "🌎 Site is now live at https://roganov.me"
