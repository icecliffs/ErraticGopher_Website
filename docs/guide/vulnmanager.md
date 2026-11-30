# 漏洞库


::: info 关于截图
截图拍摄于简体中文界面。图中若出现版本水印，仅反映拍摄当时的构建，请以「关于」页和 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) 为准。
:::
全局「漏洞库」是本地知识库，用来检索你准备的 Markdown / HTML / PDF 文档，以及 Nuclei 模板。它和项目里的 [漏洞管理](/guide/vulnreports) 不是同一页：前者是资料索引，后者是当前项目的发现台账。

打开页面时可在「漏洞文档」和「Nuclei 模板」之间切换，并按产品 / 系统或 CVE 等关键词搜索。未配置路径、未建立索引时，计数为 0，列表显示「暂无匹配的漏洞文档」。

![漏洞库](/screenshots/06-vulnmanager.png)

## 路径设置

右上角「路径设置」用于指定 0day / 文档目录和 Nuclei 相关路径，以及是否启用对应索引。保存后再使用「开始索引」。本手册截图中未填写实际路径。

![漏洞库路径设置](/screenshots/07-vulnmanager-path-settings.png)

## Nuclei 模板

切换到 Nuclei 模板后，可以查看已索引的模板统计。同样需要先在路径设置中指出模板位置。

![Nuclei 模板视图](/screenshots/08-vulnmanager-nuclei.png)

::: tip
漏洞库只帮助你检索已经放在本地的资料。本手册不介绍如何编写或执行攻击模板。
:::
