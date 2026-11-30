# 指纹管理


::: info 关于截图
截图拍摄于简体中文界面。图中若出现版本水印，仅反映拍摄当时的构建，请以「关于」页和 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) 为准。
:::
全局「指纹管理」用于维护 Web 应用 / CMS 指纹。页面顶部会显示指纹总数、内置指纹数和自定义数量。我们走查时，界面显示内置指纹 **13,789** 条，自定义为 0。

页面有三个标签：**自定义指纹**、**内置指纹库**、**匹配测试**。

## 自定义指纹

自定义列表支持按 CMS / 产品、来源、规则、位置、方式筛选，并可「添加指纹」。尚未添加时列表为空。

![自定义指纹](/screenshots/03-fingerprint-custom.png)

## 内置指纹库

内置库可以浏览和筛选已经随产品提供的规则，一般不需要从零编写即可用于识别。

![内置指纹库](/screenshots/04-fingerprint-builtin.png)

## 匹配测试

「匹配测试」用来在本地对一段响应或规则做验证，便于检查自定义指纹是否按预期命中。请只使用你有权测试的样本。

![匹配测试](/screenshots/05-fingerprint-match-test.png)
