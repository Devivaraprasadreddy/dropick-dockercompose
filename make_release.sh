#!/bin/bash
set -e

echo "🚀 Building Dropick release..."

docker compose down
docker compose build
docker compose up -d

echo "✅ Dropick is running!"
