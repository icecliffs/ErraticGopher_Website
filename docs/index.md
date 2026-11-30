---
layout: home

hero:
  name: ErraticGopher
  text: 红队全链路自动化平台
  tagline: Gh0xE9（纵观熵辰实验室）。资产发现、站点测绘、智能体作业与报告归档，闭环在同一个应用里。当前版本见关于页与 GitHub Releases。
  image:
    src: /hero.svg
    alt: ErraticGopher
  actions:
    - theme: brand
      text: 快速上手
      link: /quickstart
    - theme: alt
      text: 使用手册
      link: /intro
    - theme: alt
      text: 下载与安装
      link: /download

---

<div class="eg-home-content">

<div class="eg-search" role="button" tabindex="0" aria-label="搜索文档">
  <span class="eg-search-icon">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  </span>
  <span class="eg-search-text">搜索文档：安装、模块、界面、配置项……</span>
  <span class="eg-search-kbd"><kbd>Ctrl</kbd><kbd>K</kbd></span>
</div>

<div class="eg-ticker" aria-hidden="true">
  <div class="eg-ticker-track">
    <span>AUTHORIZED ACCESS ONLY<i>//</i>ERRATICGOPHER<i>//</i>ASSET DISCOVERY<i>//</i>SPACE MAPPING<i>//</i>PROJECT WORKSPACE<i>//</i>AGENT WORKFLOW<i>//</i>REPORT ARCHIVE<i>//</i></span>
    <span>AUTHORIZED ACCESS ONLY<i>//</i>ERRATICGOPHER<i>//</i>ASSET DISCOVERY<i>//</i>SPACE MAPPING<i>//</i>PROJECT WORKSPACE<i>//</i>AGENT WORKFLOW<i>//</i>REPORT ARCHIVE<i>//</i></span>
  </div>
</div>

<div class="eg-stats">

<div class="eg-stat">
  <div class="eg-stat-num">3</div>
  <div class="eg-stat-label">界面语言 / 简体中文 · English · 한국어</div>
</div>

<div class="eg-stat">
  <div class="eg-stat-num">13789</div>
  <div class="eg-stat-label">界面显示的内置指纹数量</div>
</div>

<div class="eg-stat">
  <div class="eg-stat-num">10</div>
  <div class="eg-stat-label">项目工具矩阵快捷入口</div>
</div>

<div class="eg-stat">
  <div class="eg-stat-num">2</div>
  <div class="eg-stat-label">运行形态 / 桌面 + Web</div>
</div>

</div>

<p class="eg-eyebrow">PRODUCT</p>

<h2 class="eg-section-title">为什么是 ErraticGopher</h2>

<p class="eg-section-sub">不是把工具堆在同一个窗口，而是按项目把发现、测绘、智能体作业和归档串起来。</p>

<div class="eg-grid">

<div class="eg-card">
  <span class="eg-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/></svg></span>
  <div class="eg-card-title">智能体 / 军团</div>
  <div class="eg-card-desc">在项目里用对话下达任务，可配置大模型、角色、权限档位与执行环境；军团总览跨项目查看运行状态。</div>
</div>

<div class="eg-card">
  <span class="eg-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5"/><path d="M12 12 19 5"/></svg></span>
  <div class="eg-card-title">资产与测绘</div>
  <div class="eg-card-desc">空间扫描、空间测绘、漏洞测绘在同一项目中展开，结果可回到仪表盘和漏洞管理中查看。</div>
</div>

<div class="eg-card">
  <span class="eg-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/></svg></span>
  <div class="eg-card-title">漏洞归档</div>
  <div class="eg-card-desc">项目内按发现和侦察报告分视图查看；全局漏洞库用于索引你自己准备的文档与模板。</div>
</div>

<div class="eg-card">
  <span class="eg-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6"/></svg></span>
  <div class="eg-card-title">按项目隔离</div>
  <div class="eg-card-desc">每个项目有独立的仪表盘、模块菜单和设置。数据写在本机启动目录，打开界面不必先登录。</div>
</div>

</div>

<p class="eg-eyebrow">INTERFACE</p>

<h2 class="eg-section-title">界面预览</h2>

<p class="eg-section-sub">以下截图均来自本地运行的公开发行包，1920×1200 全屏，拍摄于简体中文界面。图中版本水印仅反映拍摄当时的构建，请以关于页和 GitHub Releases 为准。走查时未对任何目标发起任务，也未填写密钥。</p>

### 首页与项目

新建项目后，首页会列出卡片、活跃状态和最近项目。

![首页项目列表](/screenshots/29-home-with-project.png)

### 项目仪表盘

任务、发现、资产与 Token 用量一屏可见，工具矩阵可跳到各个模块。

![项目仪表盘](/screenshots/30-project-dashboard.png)

### 智能体

在项目内建立会话、选择权限档位和模型，再对授权范围下达任务。

![项目智能体](/screenshots/32-project-agent.png)

### 系统配置

大模型、通知、代理、智能体执行环境、SSH、MCP、Skills 与外观都在同一设置页。

![大模型配置](/screenshots/10-settings-llm.png)

<p class="eg-eyebrow">GUIDE</p>

<h2 class="eg-section-title">从这里开始</h2>

<p class="eg-section-sub">先完成安装和第一个项目，再按模块阅读手册。</p>

<div class="eg-grid">

<div class="eg-card">
  <div class="eg-card-title"><a href="/download">下载与安装</a></div>
  <div class="eg-card-desc">解压最新发行包，用 EG_WEB_ADDR 监听本机 8963 端口。</div>
</div>

<div class="eg-card">
  <div class="eg-card-title"><a href="/quickstart">快速上手</a></div>
  <div class="eg-card-desc">打开首页、创建项目、认识仪表盘，需要时再配置大模型。</div>
</div>

<div class="eg-card">
  <div class="eg-card-title"><a href="/guide/project">使用手册</a></div>
  <div class="eg-card-desc">按全局界面和项目模块逐页说明，并配上全部全屏截图。</div>
</div>

<div class="eg-card">
  <div class="eg-card-title"><a href="/disclaimer">免责声明</a></div>
  <div class="eg-card-desc">仅限书面授权的目标。本手册不包含利用步骤或攻击载荷。</div>
</div>

</div>

<br>

> **合规提醒** — ErraticGopher 仅限在取得**书面授权**的目标上使用。未经授权的探测、利用或破坏行为可能违法，使用前请阅读[免责声明](/disclaimer)。

</div>
