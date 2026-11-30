# Home and projects

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

A project is the basic workspace in ErraticGopher. Module data belongs to the current project and does not leak into others.

## Home

When you are not inside a project, Home is “All projects”. You can filter by all / active / archived, switch card or list view, and search by name. If there are no projects yet, the center prompts you to create the first one. The page also shows summary counts such as projects, active projects, fingerprints, and total vulnerabilities.

![Empty project list](/screenshots/01-home.png)

After you create one, Home shows project cards, recent projects, and status tags. The sample project is `local-demo`, created during the local walkthrough.

![Home with a project](/screenshots/29-home-with-project.png)

## Enter a project

Click a card to enter the project. The left menu becomes the project menu, and the breadcrumb is “Home / project name / current page”. The top left returns to “All projects” and shows the project id (the sample is `ab0f72dde6c3`).

Project menu: Dashboard, Agent, Vulnerability management, Web mapping, PAM / cluster control, Cloud suite, Port scan, Space mapping, Data processing, Mini-program decompile.

## Dashboard

The top of the dashboard summarizes tasks, findings, asset nodes, messages, token usage, and run cost. Tabs switch among overview, asset trends, risk results, activity, and the tool matrix. Counts stay empty until you actually run work, which is expected.

![Project dashboard](/screenshots/30-project-dashboard.png)

## Tool matrix

The tool matrix collects the main project modules into shortcuts, with a scan-task list underneath. The list is empty until you launch a task. From here you can open port scan, agent, web mapping, PAM / cluster control, cloud suite, space mapping, data processing, decompile, and related pages.

![Tool matrix](/screenshots/31-project-tool-matrix.png)

## Project settings

“Project settings” in the top right can change the name and description, and bind notification groups. Create those groups first under [System settings → Notifications](/en/guide/settings#notifications). If you select none, nothing is pushed.

![Project settings](/screenshots/43-project-settings-dialog.png)
