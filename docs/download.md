# 下载与安装

本章说明如何部署运行 ErraticGopher，以及首次运行可能涉及的可选资源。

## 运行环境

| 依赖 | 版本 | 说明 |
|------|------|------|
| Windows | 10 / 11 | WebView2 运行时系统自带，无需额外安装 |
| 授权文件 | `license` | 与主程序同目录放置，见[软件授权](/license.html) |

ErraticGopher **开箱即用**：将发行包中的 `ErraticGopher.exe` 与 `license` 文件放在同一目录，双击运行即可，无需安装任何依赖。

## 获取程序

正式发行包由 Gh0xE9 提供，包含：

```
发行包/
├── ErraticGopher.exe     ← 主程序
└── license               ← 授权文件（与主程序同目录）
```

::: tip 未随附授权文件？
首次启动时程序会在启动画面显示当前机器的**机器码**，点击「复制错误信息」并将其发送给 Gh0xE9，即可获取对应的 `license` 授权文件。详见[软件授权](/license.html)。
:::

## 数据目录

数据默认保存在 `ErraticGopher.exe` 所在目录，也可通过环境变量 `ERRATICGOPHER_DATA_DIR` 指定：

```
<数据目录>/
├── global.db                  # 全局数据库（项目列表、配置、指纹库）
├── projects/
│   └── <项目ID>/
│       ├── project.db         # 项目数据库（扫描结果、资产、漏洞）
│       └── meta.json          # 项目元信息
├── skills/                    # 军团技能文件
├── browser/                   # Headless Chrome 运行时
├── wxminiapp/                 # 微信小程序反编译输出
├── qqminiapp/                 # QQ 小程序分析输出
├── results/                   # 导出结果文件
└── workspace/                 # 军团代码工作区
```

::: tip 提示
找不到扫描 / 项目数据时，注意数据在 **exe 启动目录**，而不是其他位置。
:::

## 可选资源

| 资源 | 说明 |
|------|------|
| **Docker Desktop** | 军团的内网攻击功能依赖 Kali 容器，自行安装即可，详见 [Kali Docker 工具箱](/advanced/docker.html) |
| **CyberChef** | 数据处理模块的内嵌组件，是否预装取决于发行版本；如未包含，请与 Gh0xE9 联系 |
| **军团浏览器** | 军团浏览器自动化所用的 Headless 运行时，如未预装，请与 Gh0xE9 联系 |

## 下一步

- [软件授权](/license.html) — 获取机器码并安装授权
- [快速上手](/quickstart.html) — 创建第一个项目
