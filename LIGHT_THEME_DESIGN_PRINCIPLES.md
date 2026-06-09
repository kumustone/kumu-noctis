---
name: Light Theme Design Principles
description: 为 Noctis 设计真正可用的 Light Theme 配色时应遵循的原则，以及从 Pantone/RAL 颜色库中挑选的推荐色号。
type: reference
---

# Noctis Light Theme 设计原则

## 问题根源

原版 Noctis Light 的失败在于：**把 Dark 主题的颜色直接调亮/降饱和后搬到 Light 背景上**。这导致 keyword 的亮粉、variable 的亮橙在暖白/冷白背景上发生「颜色融化」，对比度严重不足。

Light Theme 不是 Dark Theme 的倒影，它需要独立的颜色策略。

## 设计原则

### 1. 拒绝「高亮度暖色」放在浅色背景上

浅色背景（#fef8ec、#f4f6f6）上，高明度+高饱和的暖色（亮粉、亮橙、亮黄）会与背景发生色温融合，边缘发虚。

**规则**：Light 主题中的暖色必须降低亮度、提高浓度，或转向棕褐/深金方向。

### 2. Keyword 必须是「结构锚点」

`pub`、`fn`、`let`、`match`、`if`、`return` 是代码的骨架。在 Light 主题中，它们需要最高的对比度来快速定位代码结构。

**规则**：Keyword 应使用深色、沉稳的颜色。深蓝色是 Light Theme 的最佳实践（Solarized Light、GitHub Light 均如此），而不是亮粉色。

### 3. Variable 是代码的「主角」

变量名和参数名是阅读代码时眼睛追踪的核心对象。它们需要足够醒目，但不能喧宾夺主到超过 keyword 的结构作用。

**规则**：Variable 使用中等对比度的暖色（深琥珀、金棕），在浅色背景上有足够的「重量感」。

### 4. Annotation（类型）必须与 Variable 分离

Rust 等语言的类型签名非常密集（`Result<String, Vec<u8>>`）。如果 annotation 和 variable 同属暖色系，代码会出现「暖色块」，层次感消失。

**规则**：Annotation 应使用冷色系——灰色、石板蓝、深青——与暖色 variable 形成明确的冷暖分离。

### 5. Function / Support 使用深青色而非亮青色

原版 Light 中的 function 色 `#0095a8` 在深色主题中很清新，但在 Light 中对比度偏低。

**规则**：Function 应使用更深的青色或蓝绿色，避免与浅色背景冲突。

### 6. String 使用森林绿而非荧光绿

原版 Light 的 string `#00b368` 带有荧光感，长时间阅读会产生视觉残留。

**规则**：String 应使用更深、更柔和的森林绿或松绿色。

### 7. Comment 可以比正文稍深

传统观念认为 comment 应该最淡。但在现代高分辨率屏幕上，过淡的灰色反而需要眯眼才能看清。

**规则**：Light 主题中的 comment 可以使用中等深度的灰青色，保证可读性但不干扰主代码。

---

## 从颜色库 (color-library.md) 挑选的推荐色号

基于上述原则，从 Pantone/RAL 库中挑选以下色号作为 Noctis Light 的候选：

| 语义 | 推荐 Pantone 色号 | 描述 | 近似 HEX |
|------|------------------|------|---------|
| **Keyword** | PANTONE 282 C | 深蓝 | `#00205b` |
| **Keyword (备选)** | PANTONE 286 C | 蓝 | `#0057b8` |
| **Variable** | PANTONE 871 C | 金棕 | `#b89a4b` (偏亮) → 实际使用深调 `#c45c00` |
| **Annotation (保守)** | PANTONE Cool Gray 11 C | 深灰 | `#53565a` |
| **Annotation (激进)** | PANTONE 2120 C | 浅蓝 | `#6b9ac4` → 实际使用深调 `#4a6b8a` |
| **Function** | PANTONE 298 C | 天蓝 | `#41b6e6` → 实际使用深调 `#006b7d` |
| **String** | PANTONE 627 C | 深绿 | `#004d3e` → 实际使用 `#2d8a4e` |
| **Support** | PANTONE 2728 C | 蓝 | `#1e22aa` → 实际使用 `#008b9a` |

**说明**：
- Pantone 库中没有完美匹配数字屏幕亮度的所有颜色，部分色号需要根据实际屏幕效果做深浅微调。
- `variable` 的深琥珀 `#c45c00` 是在 PANTONE 871 C (金棕) 方向上进一步加深、加饱和的结果，更适配代码阅读。
- `annotation` 的 `#4a6b8a` 是从 PANTONE 2120 C (浅蓝) 向深灰蓝方向调整的结果。

---

## 应用策略

| 方案 | 说明 |
|------|------|
| **保守优化** | 只修 variable 和 annotation，其他保持原版。快速可用，保留 Noctis 识别度。 |
| **激进优化** | 全面按照上述原则重构 Light 配色，keyword 改深蓝、annotation 改蓝灰、function/string 全部加深。追求最佳可读性。 |
