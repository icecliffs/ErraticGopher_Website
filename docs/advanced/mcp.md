# MCP 外部工具服务器

MCP（Model Context Protocol）用于把**外部工具服务器**挂进[军团](/guide/army.html)的工具表，让智能体调用你自己的工具。

## 配置入口

**系统配置 → MCP**，可添加多个 MCP Server，逐个启用 / 禁用。

支持两种连接方式：

| 类型 | 说明 |
|------|------|
| **stdio** | 以子进程方式启动本地 MCP Server，通过标准输入输出通信 |
| **HTTP** | 连接远端 MCP Server 的 HTTP 端点 |

## 工具如何进入军团

1. 平台连接已启用的 Server 并拉取其工具列表
2. 工具名统一重命名为 `mcp_{serverID}__{toolName}`（符合 OpenAI function 命名规范）
3. 工具会以 `name / label / description / group / serverId / serverName / originalName` 元数据的形式出现在军团的工具列表中，可按角色裁剪

## 限制与行为

| 项目 | 说明 |
|------|------|
| 单次工具调用超时 | **2 分钟** |
| 命名冲突 | 工具名中的非法字符会被自动 sanitize，可能导致改名 |
| Server 不可用 | **该 Server 的整批工具一并消失**，不是逐个报错 |

::: tip 工具突然不见了
如果军团的工具清单里 MCP 工具整批消失，优先检查对应 Server 是否仍启用、进程是否还活着（stdio 型）或端点是否可达（HTTP 型）。
:::

## 典型用法

| 场景 | 做法 |
|------|------|
| 接入内部资产查询接口 | 写一个 stdio MCP Server 暴露 `query_asset`，军团即可在侦察阶段直接查询内网 CMDB |
| 接入自研 PoC 平台 | 暴露 `run_poc`，把公司沉淀的验证脚本变成军团可调用的工具 |
| 接入工单系统 | 暴露 `create_ticket`，让军团验证完漏洞直接开单 |

## 注意事项

- MCP 工具同样受**权限档位**与**计划模式**约束：只读档位下写操作会被拦截
- MCP Server 的输出会进入会话上下文，请控制返回体大小，避免挤占上下文窗口
- 挂载外部工具等于授予智能体调用能力，只接入你信任的 Server
