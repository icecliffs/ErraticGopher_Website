# ErraticGopher 产品手册

这是 **ErraticGopher**（Build Gh0xE9 / 纵观熵辰实验室）的产品展示与使用手册站点，基于 VitePress。默认语言为简体中文（`/`），另有 [English](./docs/en/index.md)（`/en/`）与 [한국어](./docs/ko/index.md)（`/ko/`）。

当前产品版本请以应用内「关于」页和 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) 为准，不要把文档或截图水印里的数字当成唯一支持的版本。

> **仅限在已取得书面授权的目标上使用。** 本站点只说明安装、界面与作业流程，不提供利用步骤、攻击载荷或未授权测试方法。

## 本地预览

```bash
pnpm install   # 或 npm install
pnpm dev       # vitepress dev docs
```

构建：

```bash
pnpm build     # vitepress build docs
```

产物在 `docs/.vitepress/dist`。可用环境变量 `DOCS_BASE` 指定站点前缀（默认 `/`）。共享产品元数据（仓库地址、Releases 链接等，**不含版本号**）在 `docs/.vitepress/product.ts`。

## 文档范围

手册与配图来自本地实际运行的公开 `_nolic` 发行包。截图为 1920×1200 全屏，拍摄于简体中文界面；英文 / 韩文页面复用同一批截图。本次走查未对任何目标发起扫描或利用，也未填写密钥。

程序仓库：[Gh0xE9/ErraticGopher](https://github.com/Gh0xE9/ErraticGopher)
