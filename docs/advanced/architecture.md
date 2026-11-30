# 架构与运行环境

本章面向需要排障、二次集成或团队化部署的使用者，说明 ErraticGopher 的技术架构、数据布局与环境变量。

## 技术栈

| 层 | 技术 |
|------|------|
| 桌面框架 | Wails v2（Go + WebView2） |
| 后端 | Go，SQLite（WAL + busy_timeout） |
| 前端 | Nuxt 3 + Vue 3 + Naive UI + TypeScript |
| 浏览器引擎 | chromedp（Headless Chrome，CDP） |
| 通信 | Wails Bindings / HTTP + WebSocket / gRPC（可选引擎） |

## 分层结构

```
┌──────────────────────────────────────────┐
│  前端  Nuxt 3 + Vue 3 + Naive UI          │
├──────────────────────────────────────────┤
│  通信层  Wails Bindings | HTTP/WS 引擎    │
│          gRPC 引擎（:50051，可选）         │
├──────────────────────────────────────────┤
│  Go 后端                                  │
│  军团引擎 · 端口扫描 · 漏洞测绘 · 空间测绘 │
│  目录扫描 · 凭据测试 · 指纹 · 小程序        │
│  漏洞库 · 代理池 · 工具箱（Docker/WSL）    │
│  通知 · 授权 · SSH · MCP · 事件日志        │
├──────────────────────────────────────────┤
│  数据层  SQLite（global.db + project.db） │
│          文件系统（工作区 / 证据 / 证书）   │
└──────────────────────────────────────────┘
```

## 三种运行形态

| 形态 | 入口 | 说明 |
|------|------|------|
| **桌面端** | `ErraticGopher.exe` | 主形态，Wails WebView 承载前端，能力完整 |
| **Web 模式** | 系统配置中开启 Web 服务 | 把 App 的导出方法反射为 HTTP JSON-RPC + WebSocket 事件总线，浏览器远程访问，默认 `:8080`；桌面专属能力（本机文件读写、原生对话框）自动禁用 |
| **gRPC 引擎** | `cmd/engine` | 无界面后端，`-addr` 默认 `:50051`，`-data` 指定数据目录；桌面端实际走 Wails 绑定，不走 gRPC |

## 数据目录

优先级：`ERRATICGOPHER_DATA_DIR` → 打包桌面版的标准用户目录 → exe 所在目录 → 当前工作目录 → `./data`。

```
<数据目录>/
├── global.db              # 全局库：项目列表、配置、指纹库
├── projects/<项目ID>/
│   ├── project.db         # 项目库：资产、扫描结果、漏洞、会话
│   └── meta.json          # 项目元信息
├── skills/                # 军团技能文件
├── browser/               # Headless Chrome 运行时
├── mitmproxy/             # 抓包根证书（ca.pem / ca-key.pem，目录 0700）
├── wxminiapp/             # 微信小程序反编译输出
├── qqminiapp/             # QQ 小程序分析输出
├── results/               # 导出结果
└── workspace/             # 军团代码工作区
```

::: tip macOS 上数据一定在应用包外
在 `.app` 内部写数据会导致应用包无法重新签名（跑一次之后打包就失败）。平台已强制把数据目录移出应用包，请不要手工把数据目录改回包内。
:::

## 环境变量

| 变量 | 作用 | 默认 / 兜底 |
|------|------|-------------|
| `ERRATICGOPHER_DATA_DIR` | 全局数据根目录 | exe 目录 → cwd → `./data` |
| `ERRATICGOPHER_IP2REGION_V4` | ip2region v4 离线库路径 | `internal/geoip/data/ip2region_v4.xdb` |
| `ERRATICGOPHER_AGENT_TOOLS` / `EG_AGENT_TOOLKIT` | 军团工具箱目录搜索路径（后者优先） | `exe/tools` → `{app}/tools` → `./tools` |
| `EG_ERRCLI_STATE` | errcli 守护进程状态目录 | `os.UserConfigDir()/errcli` |
| `EG_ERRCLI_ADVERTISE_IP` | 反弹 Payload 中写入的回连 IP | 本机第一张非环回 IPv4 |
| `EG_ERRCLI_MAX_WAIT_MS` | errcli 单条命令最长等待 | 600000（10 分钟），低于 30000 的下限被忽略 |
| `EG_BROWSER_PATH` | Chrome / headless-shell 路径 | 自动搜索 |
| `EG_BROWSER_HEADED` / `EG_BROWSER_HEADLESS` | 强制有头 / 无头 | 无头 |
| `EG_AGENT_PYTHON` | 军团 `run_python` 使用的解释器 | 系统 `python` |
| `EG_AGENT_JAVA` / `JAVA_HOME` | 军团 Java 工具链路径 | 无 |
| `EG_AGENT_CHAT_DEBUG` | 打开军团对话调试日志 | 关闭 |
| `WXMINIAPP_TOOL_HOME` / `E0E1_WX_HOME` | e0e1-wx 工具包目录 | `d:\tools\e0e1-wx` |
| `WXMINIAPP_PYTHON` / `E0E1_PYTHON` | 侧车桥 Python 解释器 | `<toolHome>/.venv/Scripts/python.exe` 或 `python` |
| `LICENSE_PRIVATE_KEY` | 签发授权用的 RSA 私钥 PEM | 当前目录 `license_private.pem` |
| `HTTP_PROXY` / `HTTPS_PROXY` | 北极星「攻击代理」模式下的系统代理 | 无 |

## 命令行程序

| 程序 | 用途 | 主要参数 |
|------|------|----------|
| `errcli` | 反弹会话客户端 / 守护进程 | 见 [errcli 命令行](/advanced/errcli.html) |
| `errcli-server` | 部署到 Linux 跳板 / 靶机的服务端 | `serve` / `rev` / `list` / `stop` / `restart` |
| `errcli-client` | 靶机侧反向连接服务端 | `-h`（必填）、`-p`（默认 4450）、`-l` slot（必填）、`-reconnect`（默认 3 秒） |
| `engine` | gRPC 后端引擎（无界面） | `-addr`（默认 `:50051`）、`-data` |
| `licensegen` | 签发授权文件 | `--machine-id` / `--issued-to` / `--expire-at` / `--output` |

## 需要自备的资源

| 资源 | 缺了会怎样 |
|------|-----------|
| `ip2region_v4.xdb` | IP 归属全部返回「未知」，不影响其他功能 |
| e0e1-wx 工具包 + Python | 微信小程序只能解密不能反编译 |
| `nuclei` 二进制 | Nuclei 模板无法执行（检索不受影响） |
| 0day 文档库 / Nuclei 模板库 | 漏洞库为空 |
| Linux 版 `errcli-server` | 无法通过 SSH 部署反弹会话 |
| Docker Desktop / WSL | 内网工具箱不可用，隔离档位不能选「必须隔离」 |

::: tip 缺资源是静默降级，不是报错
上表各项缺失时对应功能会**降级或不可用**，通常不会弹窗报错。排障时请先确认资源是否就位。
:::
