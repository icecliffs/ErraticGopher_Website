# Army overview and agent

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

ErraticGopher calls the cross-project summary **Army overview**, and the in-project conversation workbench **Agent**. Use them together: prepare models and roles in System settings, then open a session in the project.

::: warning
Only give tasks that stay inside a written authorization scope. This page explains how to open and read the UI. It does not provide prompt templates or exploit steps.
:::

## Army overview

The global “Army overview” nav item shows agent counts and statuses (running, abnormal, confirmed, unfinished) per project, and can filter by project. If there are no tasks yet, the page tells you to start one in a project.

![Army overview](/screenshots/02-agents.png)

## Project agent

Open Agent in the project sidebar, or arrive from the tool matrix. The page has:

- Left: sessions for this project
- Center: views such as attack path / asset inventory, and the task canvas (“no tasks launched yet” when empty)
- Right: the ErraticGopher Agent welcome area, with entry points such as capabilities and asset analysis
- Bottom: the input box, permission level (the UI can show options such as full access), and model selection

Before you start, confirm that the permission level matches this authorization window, and that a usable model is ready under [System settings → LLM configuration](/en/guide/settings#llm-configuration).

![Project agent](/screenshots/32-project-agent.png)

## Related settings

Execution environment, tools and hooks, global behavior, and preset roles are under [System settings → Agent](/en/guide/settings#agent). The role list includes names such as default, red team, pentest, credential-collection, and recon. This manual only shows where those settings live; it does not explain how to use the roles for unauthorized testing.
