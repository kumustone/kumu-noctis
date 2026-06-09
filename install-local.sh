#!/bin/bash
set -e

# One-click build and install script for local VS Code and Windsurf
# This extension is a fork of Noctis (https://github.com/liviuschera/noctis) under MIT License.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "Building themes..."
npm run build

echo "Packaging extension..."
# Clean up old vsix files to avoid ambiguity
rm -f ./*.vsix
npx vsce package --no-dependencies

VSIX_FILE=$(ls ./*.vsix | head -n 1)
if [ -z "$VSIX_FILE" ]; then
    echo "Error: Failed to generate .vsix file"
    exit 1
fi

echo "Found package: $VSIX_FILE"

# Install to VS Code
if command -v code >/dev/null 2>&1; then
    echo "Installing to VS Code..."
    code --install-extension "$VSIX_FILE" --force
else
    echo "VS Code CLI (code) not found, skipping VS Code installation."
fi

# Install to Windsurf
if command -v windsurf >/dev/null 2>&1; then
    echo "Installing to Windsurf..."
    windsurf --install-extension "$VSIX_FILE" --force
else
    echo "Windsurf CLI (windsurf) not found, skipping Windsurf installation."
fi

echo ""
echo "Done. Switch to the theme via Command Palette -> 'Color Theme' -> 'Noctis (Kumu)'"
