# System settings

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

Open System settings on the left. Groups are on the left, forms on the right: space mapping, LLM configuration, notifications, global proxy, agent, SSH hosts, MCP, Skills, tools, and appearance & language.

Settings are written to `global.db` on this machine. None of the screenshots below contain real keys, tokens, or host passwords.

## Space mapping

Configure API endpoints and credentials for space-mapping platforms here. The in-project [Space mapping](/en/guide/spacemap) page will tell you to finish this step if no API key is set. Use only accounts you own, and keep queries inside the written authorization scope.

![Space mapping platform settings](/screenshots/09-settings-spacemap.png)

## LLM configuration {#llm-configuration}

This lists providers you can connect (our walkthrough showed DeepSeek, GLM, Qwen, and an extra endpoint). Each one needs a name, API format, Base URL, and API key. You can add custom headers and pull the model list from the service. Test connectivity before you save. The page also shows how many endpoints are configured.

![LLM configuration](/screenshots/10-settings-llm.png)

The agent depends on a model configured here. You can still browse the UI without one, but you cannot actually chat.

## Notifications {#notifications}

Create notification groups and bind channels such as webhooks. Project settings can push that project's messages to selected groups. Nothing is sent until you configure this.

![Notifications](/screenshots/11-settings-notifications.png)

![New notification group](/screenshots/12-settings-notifications-new-group.png)

## Global proxy

This includes proxy routes and a proxy pool. Routes decide which traffic uses which egress; the pool holds available nodes. The Agent group has a separate proxy-pool setting for the agent.

![Proxy routes](/screenshots/13-settings-proxy-routes.png)

![Global proxy pool](/screenshots/14-settings-proxy-pool.png)

![Agent proxy pool](/screenshots/15-settings-agent-proxy-pool.png)

## Agent {#agent}

Agent settings have several sub-tabs.

### Execution environment

You can enable a Kali Docker toolbox or a WSL toolbox (both off by default). Only after you turn one on will the agent forward some commands to that environment. Isolation can be off, prefer isolation, or require isolation — if you require isolation and no environment is available, commands will not fall back to this machine. During the walkthrough both toolboxes stayed off.

![Agent execution environment](/screenshots/16-settings-agent-runtime.png)

### Tools and hooks

This switches tools the agent may call, and configures hooks. Enable them only when you understand the purpose and the target is authorized.

![Tools and hooks](/screenshots/17-settings-agent-tools-hooks.png)

### Global behavior

This controls timeouts, retries, context, and similar runtime parameters. The form is long enough to need two screenshots.

![Global behavior (top)](/screenshots/18-settings-agent-global-behavior-1.png)

![Global behavior (bottom)](/screenshots/19-settings-agent-global-behavior-2.png)

### Preset roles

You can review and adjust preset roles (for example default, red team, pentest, credential-collection, and recon). This manual only points at the setting; it does not expand role prompts or attack methods.

![Agent roles](/screenshots/20-settings-agent-roles.png)

## SSH remote hosts

Register hosts the agent may use. Adding a host requires connection details. Only add machines you are allowed to log in to, and never put passwords or private keys in the manual or a git repository.

![SSH remote hosts](/screenshots/21-settings-ssh.png)

![New SSH host](/screenshots/22-settings-ssh-new-host.png)

## MCP

Connect external MCP tool servers. The agent can call those tools only after a server is added. The list was empty during the walkthrough.

![MCP](/screenshots/23-settings-mcp.png)

## Skills

Manage skill files that give the agent reusable instructions. The list is empty until you add one.

![Skills](/screenshots/24-settings-skills.png)

## Tools

System tools and custom tools let you review or extend the tools the agent can call. Do not enable unverified external tools against unauthorized targets.

![System tools](/screenshots/25-settings-tools-system.png)

![Custom tools](/screenshots/26-settings-tools-custom.png)

## Appearance and language {#appearance-and-language}

UI language can follow the system, or be set to Simplified Chinese, English, or Korean. Themes include options such as Clay, Cloud Macaron, and Minimal Console, and you can change the accent color. Screenshots in this manual use Simplified Chinese and a dark console style.

![Appearance and language](/screenshots/27-settings-appearance.png)
