# 凭据模糊测试

凭据模糊测试（Credential Fuzz）对登录口做**用户名 / 口令枚举**，用于验证弱口令、默认账户与用户名泄露面。

## 在哪里发起

凭据模糊测试由**军团**以工具方式调用（`run_credential_fuzz`），并配套 `list_credential_dicts` 查询可用字典。它不提供独立的图形页面 —— 交给军团时说明目标登录口与判定条件即可。

## 内置字典

| 字典 | 内容 |
|------|------|
| `username` | 通用用户名 + 常见中间件默认账户 |
| `chinese_user` | 拼音用户名，约 1300 条 |
| `chinese_user_all` | 全量拼音组合，约 93 万条 |
| `phone` | 手机号模式 |
| `password` | 口令字典 |

## 口令模式

| 模式 | 行为 |
|------|------|
| `weak_cn` | 内置弱口令表（固定 36 条常见弱口令） |
| `same_as_username` | 口令与用户名相同 |
| `fixed` | 使用指定固定口令 |
| `skip` | 不做口令枚举 |

## 参数

| 参数 | 默认值 | 说明 |
|------|------|------|
| `url` / `method` | — | 登录口地址与请求方法 |
| `contentType` | `form` | `form` / `json` |
| `usernameField` / `passwordField` | — | 表单字段名 |
| `usernameDict` / `passwordMode` | — | 用户名字典与口令模式 |
| `fixedPassword` | — | `fixed` 模式下的口令 |
| `extraFields` / `headers` | — | 附加字段与请求头 |
| `maxAttempts` | — | 本次尝试次数，**上限 300** |
| `offset` | 0 | 起始偏移，用于分批续跑 |
| `delayMs` | 80 | 每次尝试间隔 |
| `successStatus` / `successContains` / `failureContains` | — | 成功 / 失败判定条件 |
| `stopOnFirstHit` | — | 命中即停 |

## 抗 CSRF 处理

每次尝试前会**重新拉取登录页的隐藏字段并刷新 CSRF token**，cookie jar 在同一次任务内复用。这是它能打穿带 token 校验表单的关键。

## 注意事项

::: warning 单次最多 300 次尝试
`chinese_user_all`（93 万条）这类大字典必须用 `offset` + `maxAttempts` **分批推进**。请求一旦失败任务即中止并返回当前 `offset`，可从该偏移继续。
:::

- 默认 HTTP 客户端超时 **15 秒**；`delayMs` 建议保持在 80 ms 以上，过小的间隔会打挂目标并被判定为攻击
- 判定条件（`successContains` / `failureContains`）决定了结果准确率，开跑前先用一次正确凭据和一次错误凭据验证判定逻辑
- 属高危动作，军团执行前会触发人工确认

## 典型用法

> 对 http://10.1.5.20/admin/login.php 做弱口令测试，用户名字典用 chinese_user，口令用弱口令表，命中即停。

军团会自动识别表单字段、配置判定条件并分批推进，命中结果登记为漏洞条目并附请求/响应取证。
