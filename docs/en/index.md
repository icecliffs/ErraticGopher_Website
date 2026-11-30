---
layout: home

hero:
  name: ErraticGopher
  text: Full-path automation for authorized red-team work
  tagline: Gh0xE9 (Zongguan Entropy Lab). Asset discovery, site mapping, agent workflows, and report archiving in one app. For the current version, see the in-app About page and GitHub Releases.
  image:
    src: /hero.svg
    alt: ErraticGopher
  actions:
    - theme: brand
      text: Quick start
      link: /en/quickstart
    - theme: alt
      text: Manual
      link: /en/intro
    - theme: alt
      text: Download and install
      link: /en/download

---

<div class="eg-home-content">

<div class="eg-search" role="button" tabindex="0" aria-label="Search the docs">
  <span class="eg-search-icon">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  </span>
  <span class="eg-search-text">Search the docs: install, modules, UI, settings…</span>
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
  <div class="eg-stat-label">UI languages / 简体中文 · English · 한국어</div>
</div>

<div class="eg-stat">
  <div class="eg-stat-num">13789</div>
  <div class="eg-stat-label">Built-in fingerprints shown in the UI at capture time</div>
</div>

<div class="eg-stat">
  <div class="eg-stat-num">10</div>
  <div class="eg-stat-label">Shortcuts on the project tool matrix</div>
</div>

<div class="eg-stat">
  <div class="eg-stat-num">2</div>
  <div class="eg-stat-label">Run modes / desktop + web</div>
</div>

</div>

<p class="eg-eyebrow">PRODUCT</p>

<h2 class="eg-section-title">Why ErraticGopher</h2>

<p class="eg-section-sub">Not a pile of tools in one window — a project-scoped path from discovery and mapping, through agent work, to an archive.</p>

<div class="eg-grid">

<div class="eg-card">
  <span class="eg-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/></svg></span>
  <div class="eg-card-title">Agent / Army</div>
  <div class="eg-card-desc">Give tasks in a project conversation. Configure models, roles, permission levels, and the execution environment. Army overview shows status across projects.</div>
</div>

<div class="eg-card">
  <span class="eg-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5"/><path d="M12 12 19 5"/></svg></span>
  <div class="eg-card-title">Assets and mapping</div>
  <div class="eg-card-desc">Port scan, space mapping, and web mapping all live in the same project. Results can be reviewed on the dashboard and in vulnerability management.</div>
</div>

<div class="eg-card">
  <span class="eg-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/></svg></span>
  <div class="eg-card-title">Vulnerability archive</div>
  <div class="eg-card-desc">Review findings and recon reports inside the project. The global library indexes documents and templates you keep locally.</div>
</div>

<div class="eg-card">
  <span class="eg-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6"/></svg></span>
  <div class="eg-card-title">Isolated by project</div>
  <div class="eg-card-desc">Each project has its own dashboard, module menu, and settings. Data stays in the launch directory on this machine. You can open the UI without logging in.</div>
</div>

</div>

<p class="eg-eyebrow">INTERFACE</p>

<h2 class="eg-section-title">Interface preview</h2>

<p class="eg-section-sub">Screenshots come from a public release package we ran locally. They are 1920×1200 fullscreen and were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check About and GitHub Releases for the current version. No tasks were launched and no secrets were entered.</p>

### Home and projects

After you create a project, the home page shows cards, active status, and recent projects.

![Project list on the home page](/screenshots/29-home-with-project.png)

### Project dashboard

Tasks, findings, assets, and token usage on one screen. The tool matrix jumps to each module.

![Project dashboard](/screenshots/30-project-dashboard.png)

### Agent

Start a session in the project, choose a permission level and a model, then give a task that stays inside the authorization scope.

![Project agent](/screenshots/32-project-agent.png)

### System settings

LLM providers, notifications, proxy, agent runtime, SSH, MCP, Skills, and appearance share one settings page.

![LLM configuration](/screenshots/10-settings-llm.png)

<p class="eg-eyebrow">GUIDE</p>

<h2 class="eg-section-title">Start here</h2>

<p class="eg-section-sub">Install and create a first project, then read the module chapters.</p>

<div class="eg-grid">

<div class="eg-card">
  <div class="eg-card-title"><a href="/en/download">Download and install</a></div>
  <div class="eg-card-desc">Unzip the latest release and listen on localhost port 8963 with EG_WEB_ADDR.</div>
</div>

<div class="eg-card">
  <div class="eg-card-title"><a href="/en/quickstart">Quick start</a></div>
  <div class="eg-card-desc">Open the home page, create a project, learn the dashboard, and configure a model when you need one.</div>
</div>

<div class="eg-card">
  <div class="eg-card-title"><a href="/en/guide/project">User manual</a></div>
  <div class="eg-card-desc">Page-by-page UI notes for global and project modules, with the same fullscreen screenshots.</div>
</div>

<div class="eg-card">
  <div class="eg-card-title"><a href="/en/disclaimer">Disclaimer</a></div>
  <div class="eg-card-desc">Use only on targets with written authorization. This manual has no exploit steps or payloads.</div>
</div>

</div>

<br>

> **Compliance** — ErraticGopher may be used only on targets with **written authorization**. Unauthorized probing, exploitation, or damage may be illegal. Read the [disclaimer](/en/disclaimer) before you use it.

</div>
