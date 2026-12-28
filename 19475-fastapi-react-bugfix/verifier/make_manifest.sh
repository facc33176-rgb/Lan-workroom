#!/usr/bin/env bash
# Regenerate MANIFEST.sha256 after editing the verifier (maintainers only).
cd "$(dirname "$0")" && find . -type f -not -path './.cache/*' -not -name MANIFEST.sha256 -not -name make_manifest.sh -not -path './variants/*' | sort | xargs sha256sum > MANIFEST.sha256
