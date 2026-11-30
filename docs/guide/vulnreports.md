# 漏洞管理


::: info 关于截图
截图拍摄于简体中文界面。图中若出现版本水印，仅反映拍摄当时的构建，请以「关于」页和 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) 为准。
:::
项目内的「漏洞管理」用来查看当前项目已经归档的发现，和全局 [漏洞库](/guide/vulnmanager) 不同。

页面有两个视图：

- **发现**：当前项目的漏洞台账，可按全部 / 严重 / 高危 / 中危 / 低危筛选，也可搜索
- **侦察报告**：按资产归集的侦察类报告

尚未产生结果时，发现视图会提示本项目暂无发现；智能体或测绘任务的结果会在完成后出现在这里。走查时未下发任何任务，因此两个视图都是空的。

![发现视图](/screenshots/33-project-vuln-reports.png)

![侦察报告视图](/screenshots/34-project-vuln-recon-reports.png)
