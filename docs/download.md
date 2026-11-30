# 下载与安装

本章对应我们实际运行过的公开 `_nolic` 发行包。具体版本以 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) 和关于页为准。

## 获取发行包

到 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) 下载**最新**发行包中与你的系统匹配的 zip。文件名通常形如 `ErraticGopher-<tag>-<platform>_nolic.zip`，`<tag>` 以 Releases 页面为准：

| 平台 | 文件 |
|------|------|
| Linux x86_64 | `ErraticGopher-<tag>-linux-amd64_nolic.zip` |
| macOS Apple Silicon | `ErraticGopher-<tag>-macos-arm64_nolic.zip` |
| Windows x86_64 | `ErraticGopher-<tag>-windows-amd64_nolic.zip` |

发行页同时提供 `SHA256SUMS.txt`，下载后建议核对校验和。

Linux 包解压后主要包含：

```text
ErraticGopher                 # 主程序
browser/                      # 自带的 headless Chrome 运行时
  chrome-headless-shell
  ...
```

**本公开 `_nolic` 包不需要授权文件，启动后也没有登录页。** 打开浏览器即可进入界面。其他发行形态如有不同，以你拿到的包和关于页为准。

## 启动（推荐只监听本机）

```bash
unzip ErraticGopher-<tag>-linux-amd64_nolic.zip
cd <解压目录>
chmod +x ErraticGopher
EG_WEB_ADDR=127.0.0.1:8963 ./ErraticGopher
```

浏览器访问 [http://127.0.0.1:8963/](http://127.0.0.1:8963/)。启动成功时，终端会打印监听地址，并提示当前是开放模式还是令牌模式。界面左下角显示「服务端模式」，右下角显示当前版本号。

Windows / macOS 同样解压后运行包内主程序，并用相同的环境变量控制监听地址。

## 环境变量

| 变量 | 说明 |
|------|------|
| `EG_WEB_ADDR` | 监听地址，例如 `127.0.0.1:8963`。不设置时默认 `0.0.0.0:8963`（所有网卡） |
| `EG_WEB_TOKEN` | 可选访问令牌。不设置则为开放模式，无需登录 |

::: danger 开放模式请不要暴露到公网
默认既不校验身份、又可能监听所有网卡。能访问该端口的人可以在这台主机上发起操作。单机使用请设置 `EG_WEB_ADDR=127.0.0.1:8963`。若必须远程访问，请设置 `EG_WEB_TOKEN`，并用防火墙或反向代理限制来源。
:::

## 数据目录

程序在**启动时的当前目录**写入数据，常见文件包括：

- `global.db` — 全局配置、项目列表、指纹与各类设置
- 项目相关数据目录
- `.web-static/` — 运行时展开的前端资源
- `.eg-instance.lock` — 单实例锁

请固定在同一个目录启动，否则会看起来像「项目消失了」。不要把存有密钥的数据目录提交到 Git 或发给无关人员。

## 首次打开

本发行包启动后直接进入首页，无需激活码或 license 文件。若窗口是空白页，先确认终端里打印的地址与端口是 `8963`，并检查是否被其他程序占用。更多情况见 [排障](/advanced/troubleshooting)。
