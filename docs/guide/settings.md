# 系统配置


::: info 关于截图
截图拍摄于简体中文界面。图中若出现版本水印，仅反映拍摄当时的构建，请以「关于」页和 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) 为准。
:::
打开左侧「系统配置」。左侧是设置分组，右侧是对应表单。分组包括：空间测绘、大模型配置、消息通知、全局代理、智能体、SSH 远程主机、MCP、Skills、工具、外观与语言。

配置会写入本机 `global.db`。以下截图均未填写真实密钥、令牌或主机口令。

## 空间测绘

在这里为空间测绘平台填写接口地址与凭据。项目里的 [空间测绘](/guide/spacemap) 页在未配置 API Key 时会提示先到本页完成设置。请只使用你自己的账号，并且查询范围不超过书面授权。

![空间测绘平台设置](/screenshots/09-settings-spacemap.png)

## 大模型配置

列出可接入的端点（走查时可见 DeepSeek、GLM 智谱、通义千问，以及「接入端点」）。每个端点需要名称、接口格式、Base URL、API Key，可选自定义请求头，并可从服务端拉取模型列表。保存前可以先做连通性测试。界面会显示已配置 / 可用端点数量。

![大模型配置](/screenshots/10-settings-llm.png)

智能体依赖这里的模型。未配置时仍可浏览界面，但无法真正对话。

## 消息通知

用于创建通知组、绑定 Webhook 等通道。项目设置里可以选择把该项目的消息推到哪些组。未配置时不会外发通知。

![消息通知](/screenshots/11-settings-notifications.png)

![新建通知组](/screenshots/12-settings-notifications-new-group.png)

## 全局代理

包含代理路由和代理池。路由决定哪些流量走哪条出口；代理池维护可用节点。「智能体」分组里还有一份 Agent 使用的代理池设置，与全局池分开配置。

![代理路由](/screenshots/13-settings-proxy-routes.png)

![全局代理池](/screenshots/14-settings-proxy-pool.png)

![智能体代理池](/screenshots/15-settings-agent-proxy-pool.png)

## 智能体

智能体设置有多个子标签。

### 执行环境

可启用 Kali Docker 工具箱或 WSL 工具箱（默认关闭）。只有打开后，智能体才会把部分命令转发到对应环境。执行隔离可选不隔离、优先隔离或必须隔离——没有可用隔离环境且选择「必须隔离」时，命令不会落到本机。走查时两个工具箱均保持关闭。

![智能体执行环境](/screenshots/16-settings-agent-runtime.png)

### 工具与钩子

用于开关智能体可调用的工具，以及配置钩子。只在你理解用途、并且目标已获授权时再启用。

![工具与钩子](/screenshots/17-settings-agent-tools-hooks.png)

### 全局行为

控制超时、重试、上下文等运行参数。内容较长，分两屏展示。

![全局行为（上）](/screenshots/18-settings-agent-global-behavior-1.png)

![全局行为（下）](/screenshots/19-settings-agent-global-behavior-2.png)

### 预置角色

可以查看和调整预置角色（如默认角色、红队角色、渗透角色、凭据获取角色、侦察角色）。本手册只指出设置位置，不展开角色提示词或攻击方法。

![智能体角色](/screenshots/20-settings-agent-roles.png)

## SSH 远程主机

登记智能体可能用到的远程主机。添加主机时需要填写连接信息。请只添加你有权登录的机器，且不要把口令或私钥写进手册或仓库。

![SSH 远程主机](/screenshots/21-settings-ssh.png)

![新建 SSH 主机](/screenshots/22-settings-ssh-new-host.png)

## MCP

用于接入外部 MCP 工具服务器。添加服务器后，智能体才可能调用这些外部工具。走查时列表为空。

![MCP](/screenshots/23-settings-mcp.png)

## Skills

用于管理技能文件，把可复用的说明提供给智能体。未添加时列表为空。

![Skills](/screenshots/24-settings-skills.png)

## 工具

分系统工具与自定义工具两个视图，用来查看或扩展智能体可调用的工具清单。不要把未经验证的外部工具直接对未授权目标启用。

![系统工具](/screenshots/25-settings-tools-system.png)

![自定义工具](/screenshots/26-settings-tools-custom.png)

## 外观与语言 {#外观与语言}

界面语言可选：跟随系统、简体中文、English、한국어。主题可在「奶油黏土」「云朵马卡龙」「极简控制台」等方案中切换，并可调整强调色。本手册截图使用简体中文与深色控制台风格。

![外观与语言](/screenshots/27-settings-appearance.png)
