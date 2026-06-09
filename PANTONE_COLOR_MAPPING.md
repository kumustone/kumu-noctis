# Pantone/RAL 颜色库映射表

将 `src/colors.mjs` 中的现有 HEX 颜色，替换为 `~/.claude/skills/color-library.md` 中**尽量接近**的 Pantone/RAL 色号对应的 HEX 近似值。

## 映射说明

- 颜色库中缺少紫色、洋红、青绿色系，因此部分映射存在妥协。
- 映射原则是：在可用色号中，选择与原始颜色在**色相家族**和**明度**上最接近的选项。
- 本映射仅覆盖语法高亮颜色（`src/colors.mjs`），Workbench/UI 颜色未涉及。

---

## Light 主题 (Lux / Hibernus / Lilac)

| 语义 | 原 HEX | Pantone/RAL 色号 | 映射 HEX | 说明 |
|------|--------|------------------|----------|------|
| comment (lux/hib) | `#8ca6a6` | PANTONE Cool Gray 6 C | `#A7A8AA` | 中性中灰，最接近原灰青色明度 |
| comment (lilac) | `#9995b7` | PANTONE Cool Gray 6 C | `#A7A8AA` | 库中无紫灰色，取最接近明度的中性灰 |
| text (lux/hib) | `#005661` | PANTONE 627 C | `#004D3E` | 深绿，库中最接近青色的深色 |
| text (lilac) | `#0c006b` | PANTONE 282 C | `#00205B` | 海军蓝，最接近深紫蓝的深色 |
| keyword | `#ff5792` | PANTONE 210 C | `#F57DA1` | 粉红，库中最接近亮粉的色号 |
| variable | `#c45c00` | PANTONE 871 C | `#B89A4B` | 金棕，库中唯一可用的棕褐色 |
| annotation | `#53565a` | PANTONE Cool Gray 11 C | `#53565A` | **完全匹配** |
| constant | `#a88c00` | PANTONE 871 C | `#B89A4B` | 金棕方向 |
| tag | `#e64100` | PANTONE Orange 021 C | `#FE5000` | 橙红，非常接近 |
| string | `#00b368` | RAL 6038 | `#00A651` | 绿色系中最接近的色号 |
| stringInterpolated | `#009456` | RAL 6038 | `#00A651` | 同上 |
| number | `#5842ff` | PANTONE 2728 C | `#1E22AA` | 库中无紫色，取最深的蓝色替代 |
| function | `#0095a8` | PANTONE 2925 C | `#009CDE` | 亮青蓝，最接近原 teal 色 |
| support | `#00bdd6` | PANTONE 298 C | `#41B6E6` | 天蓝，库中最接近青色的蓝色 |
| misc | `#0094f0` | PANTONE 298 C | `#41B6E6` | 同上 |
| invalid | `#ff530f` | PANTONE Orange 021 C | `#FE5000` | 橙红 |

---

## Dark 主题 (Noctis / Sereno / Obscuro / Azureus / Bordo / Uva / Viola)

以上主题共享同一套语法色，仅 comment/text 因主题背景而异。

### 通用语法色

| 语义 | 原 HEX | Pantone/RAL 色号 | 映射 HEX | 说明 |
|------|--------|------------------|----------|------|
| keyword | `#df769b` | PANTONE 210 C | `#F57DA1` | 粉红 |
| variable | `#e4b781` | PANTONE 871 C | `#B89A4B` | 金棕 |
| annotation | `#d67e5c` | PANTONE 7527 C | `#C4B9AC` | 灰米色，库中最接近褐橘的暖灰 |
| constant | `#d5971a` | PANTONE 871 C | `#B89A4B` | 金棕 |
| tag | `#e66533` | PANTONE Orange 021 C | `#FE5000` | 橙红 |
| string | `#49e9a6` | RAL 6038 | `#00A651` | 深绿替代薄荷绿 |
| stringInterpolated | `#16b673` | RAL 6038 | `#00A651` | 同上 |
| number | `#7060eb` | PANTONE 2728 C | `#1E22AA` | 深蓝替代紫蓝 |
| function | `#16a3b6` | PANTONE 2925 C | `#009CDE` | 亮青蓝 |
| support | `#49d6e9` | PANTONE 298 C | `#41B6E6` | 天蓝 |
| misc | `#49ace9` | PANTONE 298 C | `#41B6E6` | 天蓝 |
| invalid | `#e3541c` | PANTONE Orange 021 C | `#FE5000` | 橙红 |

### 各主题差异色

| 主题 | 语义 | 原 HEX | Pantone/RAL 色号 | 映射 HEX |
|------|------|--------|------------------|----------|
| noctis/sereno/obscuro | comment | `#5b858b` | PANTONE Cool Gray 11 C | `#53565A` |
| noctis/sereno/obscuro | text | `#b2cacd` | PANTONE Cool Gray 1 C | `#D9D9D6` |
| azureus | comment | `#5988a6` | PANTONE 2120 C | `#6B9AC4` |
| azureus | text | `#becfda` | PANTONE Cool Gray 1 C | `#D9D9D6` |
| bordo | comment | `#8b747c` | PANTONE 7527 C | `#C4B9AC` |
| bordo | text | `#cbbec2` | PANTONE 7527 C | `#C4B9AC` |
| uva | comment | `#716c93` | PANTONE Cool Gray 6 C | `#A7A8AA` |
| uva | text | `#c5c2d6` | PANTONE 663 C | `#DAD9DE` |
| viola | comment | `#7f659a` | PANTONE Cool Gray 6 C | `#A7A8AA` |
| viola | text | `#ccbfd9` | PANTONE 663 C | `#DAD9DE` |

---

## Minimus 主题

| 语义 | 原 HEX | Pantone/RAL 色号 | 映射 HEX | 说明 |
|------|--------|------------------|----------|------|
| comment | `#5e7887` | RAL 7011 | `#4A545C` | 铁灰蓝 |
| text | `#c5cdd3` | PANTONE 663 C | `#DAD9DE` | 浅灰 |
| keyword | `#c88da2` | PANTONE 210 C | `#F57DA1` | 粉红 |
| variable | `#d3b692` | PANTONE 871 C | `#B89A4B` | 金棕 |
| annotation | `#be856f` | PANTONE 7527 C | `#C4B9AC` | 灰米色 |
| constant | `#a88c00` | PANTONE 871 C | `#B89A4B` | 金棕 |
| tag | `#c37455` | PANTONE 871 C | `#B89A4B` | 金棕 |
| string | `#72c09f` | RAL 6038 | `#00A651` | 深绿 |
| stringInterpolated | `#3f8d6c` | PANTONE 627 C | `#004D3E` | 深绿 |
| number | `#7068b1` | PANTONE 2728 C | `#1E22AA` | 深蓝 |
| function | `#3f848d` | PANTONE 2925 C | `#009CDE` | 亮青蓝 |
| support | `#72b7c0` | PANTONE 298 C | `#41B6E6` | 天蓝 |
| misc | `#5998c0` | PANTONE 2120 C | `#6B9AC4` | 浅蓝 |
| invalid | `#b16a4e` | PANTONE 7527 C | `#C4B9AC` | 灰米色 |

---

## 颜色库缺失说明

以下色系在颜色库中没有对应色号，导致映射存在明显妥协：

- **紫色/紫蓝**：`number` 从紫蓝 `#7060eb` 被迫映射为深蓝 `#1E22AA`
- **洋红/玫红**：`keyword` 从玫红被迫映射为较浅的粉红 `#F57DA1`
- **青绿/薄荷绿**：`string` 从薄荷绿 `#49e9a6` 被迫映射为深绿 `#00A651`
- **Teal/深青色**：`function` 从 teal `#16a3b6` 映射为亮青蓝 `#009CDE`，色相偏蓝
- **深棕琥珀**：`variable` 从深琥珀 `#c45c00` 映射为金棕 `#B89A4B`，明显偏浅偏黄
