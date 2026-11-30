# About ErraticGopher

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

**ErraticGopher** is an integrated desktop / web tool for authorized pentest and red-team work, built by **Gh0xE9 (Zongguan Entropy Lab)**. This manual is based on a public `_nolic` release package we ran locally. For the current version, use the About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest).

It keeps asset discovery, site mapping, agent work, and vulnerability archiving in one application. Data is isolated by **project**, and modules can jump to each other. The UI supports **Simplified Chinese / English / 한국어**, switched under System settings → Appearance & language.

![About page: product name, current version, and Build Gh0xE9 (Zongguan Entropy Lab). Watermarks in the image reflect the build at capture time.](/screenshots/28-about.png)

## What you will see

Global navigation when you are not inside a project:

| Entry | Purpose |
|------|------|
| Home | All projects; create / filter / archive |
| Fingerprints | Built-in and custom Web / CMS fingerprints |
| Vulnerability library | Local document and Nuclei template index |
| Army overview | Agent status across projects |
| System settings | LLM, notifications, proxy, agent, SSH, MCP, Skills, tools, appearance |
| About | Version, build information, and the safety disclaimer |

Inside a project the left menu becomes: Dashboard, Agent, Vulnerability management, Web mapping, PAM / cluster control, Cloud suite, Port scan, Space mapping, Data processing, and Mini-program decompile.

## Run modes

The current public package can start as a **web service** (the form we actually used): it listens on an HTTP port and you open the UI in a browser. The footer shows “server mode”. The default port is `8963`. It can also run as a desktop app (Wails WebView). Both modes share the same UI.

Data is written in the **launch directory** (for example `global.db` and project data). You can open the UI and create projects without an external account. Talking to the agent or querying space-mapping platforms requires keys you configure yourself — the screenshots in this manual do not contain real secrets.

## How to read this manual

1. [Download and install](/en/download) — unzip the release and start it
2. [Quick start](/en/quickstart) — from the home page to your first project
3. Later chapters follow the UI modules and reuse the same fullscreen screenshots

Older documents that used other product names or “cut-down edition” wording are outdated. Follow this manual, the About page, and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest).
