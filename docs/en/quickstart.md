# Quick start

This chapter takes you from launch to a first project and a first look at the main UI. All screenshots come from a public release package we ran locally, in Simplified Chinese. Any version watermark reflects the build at capture time. The sample project is named `local-demo`.

::: warning Authorization scope
Use later modules only on targets with written authorization. This page stays in the UI: it does not launch scans, crawls, or exploits, and it does not fill in any API key, cloud secret, or SSH credential.
:::

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

## 1. Start and open the UI

Follow [Download and install](/en/download) to unpack the release. Recommended:

```bash
EG_WEB_ADDR=127.0.0.1:8963 ./ErraticGopher
```

Open [http://127.0.0.1:8963/](http://127.0.0.1:8963/) in a browser. You will see “All projects” on the home page. The first time, the list is empty; click “New project” or “Create your first project”.

![Home after start](/screenshots/01-home.png)

## 2. Learn the global navigation

- Left: Home, Fingerprints, Vulnerability library, Army overview
- Lower left: System settings, About
- Top right: resource usage and appearance / language shortcuts
- A desktop companion may appear in the lower right; it is not required to finish work
- Footer: server mode, plus the current version as shown by the running build

Change language and theme under [System settings → Appearance & language](/en/guide/settings#appearance-and-language). The screenshots in this manual use Simplified Chinese.

## 3. Create a project

Click “New project”, enter a name such as `local-demo`, and open it. Back on the home page you will see the card, its status (active), and recent projects.

![Home after creating local-demo](/screenshots/29-home-with-project.png)

Inside the project, “Project settings” in the top right can change the name and description, and bind notification groups created under System settings.

![Project settings dialog](/screenshots/43-project-settings-dialog.png)

## 4. Glance at the dashboard and tool entries

The project dashboard summarizes tasks, findings, assets, messages, and token usage. Tabs switch among overview, asset trends, risk results, activity, and the tool matrix.

![Project dashboard](/screenshots/30-project-dashboard.png)

The tool matrix provides shortcuts into the main modules, matching the left menu: port scan, agent, web mapping, PAM / cluster control, cloud suite, space mapping, data processing, vulnerability library, decompile, and so on. The scan-task area is empty until you launch a task.

![Tool matrix](/screenshots/31-project-tool-matrix.png)

## 5. If you need the agent, configure an LLM first

Open **System settings → LLM configuration**. The page lists providers you can connect (DeepSeek, GLM, Qwen, and an extra endpoint in our walkthrough). Fill in a Base URL and API key, then test connectivity and save. Prefer a model that supports tool calling. Keep keys on your machine.

![LLM configuration](/screenshots/10-settings-llm.png)

After that, open Agent in the project to start a session. Before any task, confirm the permission level and that the target is inside the written authorization scope.

![Project agent](/screenshots/32-project-agent.png)

## 6. Next

Continue with the module that matches your authorized scope:

- [Port scan](/en/guide/portscan), [Space mapping](/en/guide/spacemap), [Web mapping](/en/guide/webcrawl)
- [Vulnerability management](/en/guide/vulnreports), [Army overview and agent](/en/guide/army)
- Notifications, proxy, MCP, and SSH under [System settings](/en/guide/settings)

Do not click Start against unauthorized public assets or anyone else's environment.
