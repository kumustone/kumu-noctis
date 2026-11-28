# Fork 说明

这是 [liviuschera/noctis](https://github.com/liviuschera/noctis) 的个人 fork，
保留上游 MIT 许可（见 `LICENSE.md`），差异只在配色与少量 UI 色值。

## 构建与本地安装

```bash
npm run build            # src/*.mjs → themes/*.json
./install-local.sh       # 构建 + vsce package + 安装到本机 VS Code / Windsurf
```

主题源码的结构见 `CLAUDE.md`：`src/colors.mjs`、`src/syntax.mjs`、`src/workbench/*.mjs`
是可编辑源，`themes/` 是生成产物，不要手改。

## 与上游同步

```bash
git remote add upstream https://github.com/liviuschera/noctis.git   # 首次
git fetch upstream && git merge upstream/master
npm run build
```

冲突集中在 `src/colors.mjs` 与 `src/workbench/`——那正是本 fork 的定制点。

## 发布

`package.json` 的 `publisher` 仍是 `liviuschera`，**不会也不应发布到 Marketplace**；
只做本地构建安装。安装后的扩展 ID 为 `liviuschera.noctis-kumu`。
