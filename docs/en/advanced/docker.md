# Execution environment

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

Under [System settings → Agent → Execution environment](/en/guide/settings#agent) you can enable a Kali Docker toolbox or a WSL toolbox. Both are off by default. The help text says the agent only forwards some commands after you enable a toolbox.

Isolation has three levels:

- No isolation
- Prefer isolation (forward when an environment exists, otherwise run on this machine)
- Require isolation (refuse to run if no environment is available; do not fall back to this machine)

During the walkthrough both toolboxes stayed off, and the isolation level was left at the UI default. No commands were executed in a container.

![Execution environment](/screenshots/16-settings-agent-runtime.png)

This page only shows where the setting is. Before you enable a toolbox, make sure the environment is ready on this machine, and only use it inside an authorized scope.
