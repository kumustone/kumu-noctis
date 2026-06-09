# Light 主题变量色优化记录

## 问题描述

Noctis 的三个 Light 主题（Lux、Hibernus、Lilac）中，局部变量和函数参数使用的颜色为 `#fa8900`（亮橙色）。
在浅色背景下，该颜色与背景的对比度不足，导致：
- 边缘发虚，长时间阅读容易疲劳
- 在 Rust、JavaScript 等语言中，变量名和参数不够清晰

特别是 **Lux** 主题的暖白背景（`#fef8ec`）下，亮橙色几乎与背景融为一体，问题最为严重。

## 优化方案

### 保守方案（已采用）

将 Lux、Hibernus、Lilac 三个 Light 主题的 `variable` 色统一从 `#fa8900` 调整为 **`#c45c00`**（深琥珀/棕橙色）。

**原因**：
- 保持暖色色相，不影响原有的语义颜色系统
- 降低亮度、提高饱和度，在浅色背景上更有「重量感」
- 对比度明显提升，长时间编码眼睛更舒服
- 与 `annotation` 色（`#b3694d`）仍有足够区分度

### 后续调整

将 `variable` 改为 `#c45c00` 后，实际使用中发现 `annotation`（`#b3694d`）与新 `variable` 色过于接近，在 Rust 等强类型语言中导致「深橙色泛滥」——类型名（如 `JNIEnv`、`String`）和变量名（如 `env`、`request_body`）难以区分。

**修复**：将 `annotation` 色从 `#b3694d` 调整为 **`#8a5a5a`**（偏红的灰褐）。

- 与 `#c45c00`（深琥珀/橙褐）形成「红灰 vs 橙褐」的明确色相分离
- 比 keyword 的亮玫红 `#ff5792` 更深，不会冲突
- 在浅色背景上更沉稳，不再与变量「打架」

### 未采用的精细方案

曾考虑过为不同 Light 主题分别微调（Lux 用 `#c45c00`，Hibernus/Lilac 用稍亮的 `#bf5700`）。
经实际效果对比，两者差异微乎其微，不值得增加维护复杂度，因此放弃。

## 修改位置

- `src/colors.mjs` 中 `lux`、`hibernus`、`lilac` 的 `variable` 字段和 `annotation` 字段
- 修改后需执行 `npm run build` 重新生成 `themes/*.json`

## 效果验证

可通过 `preview-variable-colors.html` 查看原始颜色与保守方案的并排对比。
