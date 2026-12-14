#!/usr/bin/env bash
# Publish the built site to a web server folder, under its version number.
# This is the reviewed version of the script discussed in the portfolio deck.
#
# Usage: DEPLOY_DIR=/var/www/docs ./scripts/publish-docs.sh
#        DRY_RUN=1 DEPLOY_DIR=/tmp/site ./scripts/publish-docs.sh
set -euo pipefail

: "${DEPLOY_DIR:?DEPLOY_DIR must be set}"
BUILD_DIR="build"
BRANCH="${BRANCH:-$(git rev-parse --abbrev-ref HEAD)}"
VERSION="$(node -p "require('./package.json').version.split('.').slice(0, 2).join('.')")"

npm run build

if [ "$BRANCH" = "main" ]; then
  echo "Publishing version ${VERSION} from main"
fi

TARGET="${DEPLOY_DIR}/${VERSION}"
if [ "${DRY_RUN:-0}" = "1" ]; then
  echo "Dry run: would publish ${BUILD_DIR}/ to ${TARGET}"
  exit 0
fi

mkdir -p -- "$TARGET"
rm -rf -- "${TARGET:?}"/*
cp -r -- "${BUILD_DIR}"/. "$TARGET"/
echo "Published ${BUILD_DIR}/ to ${TARGET}"
