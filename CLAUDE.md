# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Noctis is a VS Code theme extension with 11 variants (8 dark, 3 light). Themes are not authored as static JSON; they are generated from modular source files.

## Build

- **Build all themes**: `npm run build` (runs `node src/build.mjs`)
- The build writes generated theme JSON files to `./themes/`.
- **Always run the build after modifying any source file** in `src/` before testing the extension or committing changes.

## Theme Architecture

The source is organized as a small code-generation pipeline:

1. **`src/colors.mjs`** — Defines the syntax token colors for each theme variant (e.g., `comment`, `keyword`, `string`).
2. **`src/syntax.mjs`** — Defines the TextMate scope mappings (which scopes correspond to which token categories).
3. **`src/createSyntax.mjs`** — Combines `syntax.mjs` with a variant's colors from `colors.mjs` to produce the `tokenColors` array.
4. **`src/workbench/*.mjs`** — One file per theme variant. Each exports a function that takes the generated `tokenColors` array and returns a complete theme object including all UI/workbench colors (`colors` key) and the syntax tokens.
5. **`src/build.mjs`** — Orchestrates the pipeline: imports all workbench variants, generates paths, and writes final JSON files to `themes/`.

### Directory Layout

- `src/workbench/` — Theme variant workbench/UI color definitions (editable source).
- `src/colors.mjs` — Syntax color palette per variant (editable source).
- `src/syntax.mjs` — TextMate scope rules (editable source).
- `themes/` — **Generated output**. Do not edit these JSON files directly; they are overwritten on every build.
- `package.json` — Extension manifest. When adding a new theme variant, register it in both `src/build.mjs` and `package.json` under `contributes.themes`.

## Adding or Modifying a Theme Variant

1. Add or edit the workbench file in `src/workbench/<name>.mjs`.
2. Add the color palette to `src/colors.mjs` under the matching key.
3. Register the variant in `src/build.mjs` inside the `THEMES` array.
4. Add the theme entry to `package.json` under `contributes.themes`.
5. Run `npm run build` to generate `themes/<name>.json`.

## No Tests or Linting

This project has no test suite or linter. Validation is done by building the themes and loading the extension in VS Code.
