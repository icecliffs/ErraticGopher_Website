# errcli 命令行

`errcli` 是 ErraticGopher 的命令行工具，用于无界面管理引擎与反弹会话，随发行包提供。

## 命令总览

```text
errcli <command> [flags]

命令：
  daemon   启动 agent 守护进程（默认端口 4450）
  rev      开启反弹会话监听
  list     列出当前会话
  stop     停止会话
  restart  重启会话
  version  查看版本
```

## 启动守护进程

```bash
errcli daemon                     # 默认 0.0.0.0:4450
errcli-server serve -p 4450 -H 0.0.0.0  # 自定义端口与绑定地址
```

| 参数 | 说明 |
|------|------|
| `-p` | agent 监听端口（默认 `4450`） |
| `-H` | 监听地址（默认 `0.0.0.0`） |

::: tip
`errcli` 的 `daemon` 子命令使用固定默认端口；需要自定义端口 / 绑定地址时，用跳板侧的 `errcli-server serve` 启动。
:::

## 反弹会话（rev）

```bash
errcli rev -l 1 -p 4444 -a 47.120.55.251
```

| 参数 | 说明 |
|------|------|
| `-l` | 会话槽位（1–32） |
| `-p` | 监听端口，默认 `4440 + 槽位` |
| `-H` | 监听地址（默认 `0.0.0.0`） |
| `-a` | Payload 中的回连 IP（公网目标填公网 IP；也可用环境变量 `EG_ERRCLI_ADVERTISE_IP`） |

::: tip
`-a` 只影响生成的 Payload 回连地址，不影响实际监听绑定 —— 监听用 `-H` 控制。
:::

## 可用 Payload

一键生成六类反弹 Payload：`bash` / `sh` / `bash -i` / `nc` / `python`，以及后台执行包装形式（`nohup ... > /tmp/.errcli-lN.log`）。槽位号会写进日志文件名，便于区分多次会话。

## 经 SSH 部署到 Linux

军团或运维流程可把 `errcli-server` 通过 SSH 上传到目标机的 `/tmp/errcli` 并校验可执行权限，随后在该主机上起会话 —— 无需手工登录操作。

::: warning 部署前先编译服务端
SSH 部署依赖 `tools/errcli-server-linux-amd64`，请先执行 `scripts/build-errcli.ps1` 生成该二进制，否则部署会失败。
:::

## 会话管理

```bash
errcli list          # 列出会话
errcli stop <slot>   # 停止指定会话
errcli restart       # 重启会话
```

## 限制

| 项目 | 限制 |
|------|------|
| 槽位 | 1–32 |
| 默认监听端口 | `4440 + 槽位` |
| agent 通道端口 | 4450 |
| 单条命令等待 | 默认 30 秒，上限 10 分钟（`EG_ERRCLI_MAX_WAIT_MS`，低于 30000 的下限被忽略） |
| 单条输出 | 512 KB |

## 注意事项

::: warning `-a` 不改变监听地址
`-a` 只影响 Payload 里写入的回连 IP。监听始终默认绑定 `0.0.0.0`，用 `-H` 指定内网 IP 是无效写法（代码会强制改回并给出提示）。
:::

- **云 VPS 首张网卡常是内网地址**（RFC1918），对公网目标必须显式 `-a <公网IP>`，否则目标连不回来
- 通信为换行分隔的 JSON 线路协议（register / exec / result / ping / pong），穿越代理时请确保长连接不被切断
- 属高危动作，军团触发时会弹出人工确认
