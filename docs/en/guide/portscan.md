# Port scan

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

Project Port scan is for port and service identification on **IPs, domains, or ranges you have written authorization to test**. Tasks are organized in tabs; you can add a tab.

The form has:

- **Targets:** one per line; the UI explains that you can enter hosts, ranges, or networks
- **Scan parameters:** mode (TCPConnect is visible as a default), timeout, concurrency, retries, rate, and service-detection options
- **Ports:** common-port presets, excluded ports, and extra ports

Results appear in the table below and can be copied or exported. “Start scan” was not clicked in the walkthrough, so the table is empty.

![Port scan](/screenshots/36-project-portscan.png)

Do not put unauthorized public addresses in the target box.
