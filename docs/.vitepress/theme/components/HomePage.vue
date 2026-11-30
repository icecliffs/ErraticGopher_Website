<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import SessionMock from './SessionMock.vue'

function scrollToBody(event: Event) {
  event.preventDefault()
  if (typeof document === 'undefined') return
  const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('eg-home-body')?.scrollIntoView({
    behavior: prefersReduce ? 'auto' : 'smooth'
  })
}

const { lang } = useData()

const locale = computed<'zh' | 'en' | 'ko'>(() => {
  if (lang.value.startsWith('en')) return 'en'
  if (lang.value.startsWith('ko')) return 'ko'
  return 'zh'
})

const prefix = computed(() => {
  if (locale.value === 'en') return '/en'
  if (locale.value === 'ko') return '/ko'
  return ''
})

const href = (path: string) => withBase(`${prefix.value}${path}`)

const t = computed(() => {
  if (locale.value === 'en') {
    return {
      kicker: 'Gh0xE9  ·  Zongguan Entropy Lab',
      title: 'ErraticGopher',
      subtitle: 'Full-path automation for authorized red-team work',
      lead: 'Asset discovery, site mapping, agent workflows, and report archiving close the loop in a single application. Work is organized by project, and data stays on this machine.',
      ctaStart: 'Get started',
      ctaDocs: 'Documentation',
      ctaDownload: 'Download and install',
      scroll: 'Scroll for a closer look',
      logoAlt: 'ErraticGopher product mark',
      labLogoAlt: 'Gh0xE9 laboratory mark',
      facts: [
        { k: 'Languages', v: '简体中文  ·  English  ·  한국어' },
        { k: 'Run modes', v: 'Desktop and web service' },
        { k: 'Isolation', v: 'One project, local data' },
        { k: 'Scope', v: 'Written authorization only' }
      ],
      whyEyebrow: 'Product',
      whyTitle: 'Why ErraticGopher',
      whyLead: 'Not a pile of tools in one window — a project-scoped path from discovery and mapping, through agent work, to an archive.',
      cards: [
        {
          t: 'Agent / Army',
          d: 'Give tasks in a project conversation. Configure models, roles, permission levels, and the execution environment. Army overview shows status across projects.'
        },
        {
          t: 'Assets and mapping',
          d: 'Port scan, space mapping, and web mapping all live in the same project. Results can be reviewed on the dashboard and in vulnerability management.'
        },
        {
          t: 'Vulnerability archive',
          d: 'Review findings and recon reports inside the project. The global library indexes documents and templates you keep locally.'
        },
        {
          t: 'Isolated by project',
          d: 'Each project has its own dashboard, module menu, and settings. Data stays in the launch directory on this machine. You can open the UI without logging in.'
        }
      ],
      flowEyebrow: 'Workflow',
      flowTitle: 'A closed loop in one project',
      flowLead: 'Create a project, discover and map authorized assets, assign work to an agent, and file the result. The current version is always on the in-app About page and on GitHub Releases.',
      steps: [
        { n: '01', t: 'Create a project', d: 'Open a workspace with its own dashboard, modules, and settings.' },
        { n: '02', t: 'Discover and map', d: 'Run port scan and space mapping against authorized targets, then keep the evidence in the project.' },
        { n: '03', t: 'Work with an agent', d: 'Start a session, choose a permission level and a model, and stay inside the authorization scope.' },
        { n: '04', t: 'File the archive', d: 'Findings and reports stay with the project, on this machine, ready for review.' }
      ],
      shotsEyebrow: 'Interface',
      shotsTitle: 'The product in actual use',
      shotsLead: 'Screenshots come from a public release package we ran locally, at 1920×1200 fullscreen. No tasks were launched against a target, and no secrets were entered.',
      shots: [
        { src: '/screenshots/30-project-dashboard.png', alt: 'Project dashboard', cap: 'Project dashboard — tasks, findings, and assets on one screen', featured: true },
        { src: '/screenshots/29-home-with-project.png', alt: 'Home with a project', cap: 'Home — projects, status, and recent work', featured: false },
        { src: '/screenshots/32-project-agent.png', alt: 'Project agent', cap: 'Agent — a project session with a permission level and a model', featured: false },
        { src: '/screenshots/36-project-portscan.png', alt: 'Port scan', cap: 'Port scan — authorized targets, parameters, and results', featured: false },
        { src: '/screenshots/37-project-spacemap.png', alt: 'Space mapping', cap: 'Space mapping — services and fingerprints in the same project', featured: false }
      ],
      startEyebrow: 'Guide',
      startTitle: 'Start here',
      startLead: 'Install the latest release, create a first project, then read the module chapters.',
      start: [
        { href: '/download', t: 'Download and install', d: 'Unzip the latest release and listen on localhost port 8963 with EG_WEB_ADDR.' },
        { href: '/quickstart', t: 'Quick start', d: 'Open the home page, create a project, learn the dashboard, and configure a model when you need one.' },
        { href: '/guide/project', t: 'User manual', d: 'Page-by-page UI notes for global and project modules, with the same fullscreen screenshots.' },
        { href: '/disclaimer', t: 'Disclaimer', d: 'Use only on targets with written authorization. This manual has no exploit steps or payloads.' }
      ],
      searchLabel: 'Search the docs',
      searchText: 'Search the docs: install, modules, UI, settings…',
      complianceTitle: 'Compliance',
      compliance:
        'ErraticGopher may be used only on targets with written authorization. Unauthorized probing, exploitation, or damage may be illegal. Read the ',
      disclaimerLink: 'disclaimer',
      complianceAfter: ' before you use it.'
    }
  }

  if (locale.value === 'ko') {
    return {
      kicker: 'Gh0xE9  ·  종관엔트로피 연구소',
      title: 'ErraticGopher',
      subtitle: '승인된 레드팀 작업을 위한 전 구간 자동화',
      lead: '자산 발견, 사이트 매핑, 에이전트 작업, 보고서 보관을 하나의 앱에서 이어서 닫습니다. 작업은 프로젝트 단위로 나뉘며, 데이터는 이 컴퓨터에 남습니다.',
      ctaStart: '시작하기',
      ctaDocs: '사용 설명서',
      ctaDownload: '다운로드와 설치',
      scroll: '아래로 내려 자세히 보기',
      logoAlt: 'ErraticGopher 제품 마크',
      labLogoAlt: 'Gh0xE9 연구소 마크',
      facts: [
        { k: '언어', v: '简体中文  ·  English  ·  한국어' },
        { k: '실행 형태', v: '데스크톱과 웹 서비스' },
        { k: '격리', v: '프로젝트 단위, 로컬 데이터' },
        { k: '범위', v: '서면 승인된 대상만' }
      ],
      whyEyebrow: 'Product',
      whyTitle: '왜 ErraticGopher인가',
      whyLead: '도구를 한 창에 쌓아 둔 것이 아니라, 프로젝트 단위로 발견·매핑·에이전트 작업·보관까지 이어 줍니다.',
      cards: [
        {
          t: '에이전트 / 군단',
          d: '프로젝트 대화로 작업을 지시합니다. 모델, 역할, 권한 단계, 실행 환경을 설정할 수 있고, 군단 개요에서 프로젝트 상태를 봅니다.'
        },
        {
          t: '자산과 매핑',
          d: '포트 스캔, 공간 매핑, 웹 매핑이 같은 프로젝트에 있으며, 결과는 대시보드와 취약점 관리에서 볼 수 있습니다.'
        },
        {
          t: '취약점 보관',
          d: '프로젝트에서 발견과 정찰 보고서를 검토합니다. 전역 라이브러리는 로컬에 둔 문서와 템플릿을 인덱싱합니다.'
        },
        {
          t: '프로젝트 단위 격리',
          d: '각 프로젝트는 자체 대시보드, 모듈 메뉴, 설정을 가집니다. 데이터는 이 컴퓨터의 시작 디렉터리에 남고, 로그인 없이 UI를 열 수 있습니다.'
        }
      ],
      flowEyebrow: 'Workflow',
      flowTitle: '한 프로젝트 안의 닫힌 흐름',
      flowLead: '프로젝트를 만들고, 승인된 자산을 발견·매핑한 뒤 에이전트에 작업을 맡기고 결과를 보관합니다. 현재 버전은 앱의 정보 페이지와 GitHub Releases를 확인하세요.',
      steps: [
        { n: '01', t: '프로젝트 만들기', d: '자체 대시보드, 모듈, 설정을 가진 작업 공간을 엽니다.' },
        { n: '02', t: '발견과 매핑', d: '승인된 대상을 포트 스캔·공간 매핑하고, 증거를 프로젝트에 남깁니다.' },
        { n: '03', t: '에이전트와 작업', d: '세션을 열고 권한 단계와 모델을 고른 뒤, 승인 범위 안에서 지시합니다.' },
        { n: '04', t: '보관', d: '발견과 보고서는 이 컴퓨터의 프로젝트에 남아 검토할 수 있습니다.' }
      ],
      shotsEyebrow: 'Interface',
      shotsTitle: '실제 제품 화면',
      shotsLead: '스크린샷은 로컬에서 실행한 공개 배포 패키지에서 촬영했습니다. 1920×1200 전체 화면입니다. 대상을 향한 작업은 시작하지 않았고 비밀 값도 입력하지 않았습니다.',
      shots: [
        { src: '/screenshots/30-project-dashboard.png', alt: '프로젝트 대시보드', cap: '프로젝트 대시보드 — 작업, 발견, 자산을 한 화면에서', featured: true },
        { src: '/screenshots/29-home-with-project.png', alt: '프로젝트가 있는 홈', cap: '홈 — 프로젝트, 상태, 최근 작업', featured: false },
        { src: '/screenshots/32-project-agent.png', alt: '프로젝트 에이전트', cap: '에이전트 — 권한 단계와 모델이 있는 프로젝트 세션', featured: false },
        { src: '/screenshots/36-project-portscan.png', alt: '포트 스캔', cap: '포트 스캔 — 승인된 대상, 매개변수, 결과', featured: false },
        { src: '/screenshots/37-project-spacemap.png', alt: '공간 매핑', cap: '공간 매핑 — 같은 프로젝트의 서비스와 지문', featured: false }
      ],
      startEyebrow: 'Guide',
      startTitle: '여기서 시작',
      startLead: '최신 릴리스를 설치하고 첫 프로젝트를 만든 뒤 모듈 장을 읽으세요.',
      start: [
        { href: '/download', t: '다운로드와 설치', d: '최신 릴리스를 풀고 EG_WEB_ADDR로 로컬 포트 8963을 수신합니다.' },
        { href: '/quickstart', t: '빠른 시작', d: '홈을 열고 프로젝트를 만든 뒤 대시보드를 살펴보고, 필요하면 모델을 구성합니다.' },
        { href: '/guide/project', t: '사용 설명서', d: '전역·프로젝트 모듈을 페이지별로 설명하며, 같은 전체 화면 스크린샷을 재사용합니다.' },
        { href: '/disclaimer', t: '면책 조항', d: '서면 승인을 받은 대상에서만 사용하세요. 이 설명서에는 익스플로잇 절차나 페이로드가 없습니다.' }
      ],
      searchLabel: '문서 검색',
      searchText: '문서 검색: 설치, 모듈, UI, 설정…',
      complianceTitle: '준수 안내',
      compliance:
        'ErraticGopher는 서면 승인을 받은 대상에서만 사용할 수 있습니다. 무단 탐지, 악용, 파괴는 불법이 될 수 있습니다. 사용 전에 ',
      disclaimerLink: '면책 조항',
      complianceAfter: '을 읽으세요.'
    }
  }

  return {
    kicker: 'Gh0xE9  ·  纵观熵辰实验室',
    title: 'ErraticGopher',
    subtitle: '红队全链路自动化平台',
    lead: '资产发现、站点测绘、智能体作业与报告归档，闭环在同一个应用里。工作按项目隔离，数据留在本机。',
    ctaStart: '快速上手',
    ctaDocs: '使用手册',
    ctaDownload: '下载与安装',
    scroll: '向下查看界面与流程',
    logoAlt: 'ErraticGopher 产品标识',
    labLogoAlt: 'Gh0xE9 实验室标识',
    facts: [
      { k: '界面语言', v: '简体中文  ·  English  ·  한국어' },
      { k: '运行形态', v: '桌面端与 Web 服务' },
      { k: '隔离方式', v: '按项目划分，数据留在本机' },
      { k: '使用范围', v: '仅限书面授权目标' }
    ],
    whyEyebrow: 'Product',
    whyTitle: '为什么是 ErraticGopher',
    whyLead: '不是把工具堆在同一个窗口，而是按项目把发现、测绘、智能体作业和归档串起来。',
    cards: [
      {
        t: '智能体 / 军团',
        d: '在项目里用对话下达任务，可配置大模型、角色、权限档位与执行环境；军团总览跨项目查看运行状态。'
      },
      {
        t: '资产与测绘',
        d: '空间扫描、空间测绘、漏洞测绘在同一项目中展开，结果可回到仪表盘和漏洞管理中查看。'
      },
      {
        t: '漏洞归档',
        d: '项目内按发现和侦察报告分视图查看；全局漏洞库用于索引你自己准备的文档与模板。'
      },
      {
        t: '按项目隔离',
        d: '每个项目有独立的仪表盘、模块菜单和设置。数据写在本机启动目录，打开界面不必先登录。'
      }
    ],
    flowEyebrow: 'Workflow',
    flowTitle: '在同一个项目里闭环',
    flowLead: '新建项目，对授权目标做发现与测绘，再交给智能体作业，并把结果归档。当前版本以应用内关于页和 GitHub Releases 为准。',
    steps: [
      { n: '01', t: '创建项目', d: '打开一个独立的工作区，拥有自己的仪表盘、模块和设置。' },
      { n: '02', t: '发现与测绘', d: '在授权范围内做空间扫描和空间测绘，把证据留在项目中。' },
      { n: '03', t: '智能体作业', d: '建立会话，选择权限档位与模型，并始终留在授权范围内。' },
      { n: '04', t: '报告归档', d: '发现与报告随项目保存在本机，随时可以复查。' }
    ],
    shotsEyebrow: 'Interface',
    shotsTitle: '实际运行中的界面',
    shotsLead: '以下截图均来自本地运行的公开发行包，1920×1200 全屏。走查时未对任何目标发起任务，也未填写密钥。',
    shots: [
      { src: '/screenshots/30-project-dashboard.png', alt: '项目仪表盘', cap: '项目仪表盘 — 任务、发现与资产一屏可见', featured: true },
      { src: '/screenshots/29-home-with-project.png', alt: '带项目的首页', cap: '首页 — 项目卡片、状态与最近工作', featured: false },
      { src: '/screenshots/32-project-agent.png', alt: '项目智能体', cap: '智能体 — 带权限档位与模型的项目会话', featured: false },
      { src: '/screenshots/36-project-portscan.png', alt: '空间扫描', cap: '空间扫描 — 授权目标、参数与结果', featured: false },
      { src: '/screenshots/37-project-spacemap.png', alt: '空间测绘', cap: '空间测绘 — 同一项目中的服务与指纹', featured: false }
    ],
    startEyebrow: 'Guide',
    startTitle: '从这里开始',
    startLead: '先安装最新发行包并创建第一个项目，再按模块阅读手册。',
    start: [
      { href: '/download', t: '下载与安装', d: '解压最新发行包，用 EG_WEB_ADDR 监听本机 8963 端口。' },
      { href: '/quickstart', t: '快速上手', d: '打开首页、创建项目、认识仪表盘，需要时再配置大模型。' },
      { href: '/guide/project', t: '使用手册', d: '按全局界面和项目模块逐页说明，并配上全部全屏截图。' },
      { href: '/disclaimer', t: '免责声明', d: '仅限书面授权的目标。本手册不包含利用步骤或攻击载荷。' }
    ],
    searchLabel: '搜索文档',
    searchText: '搜索文档：安装、模块、界面、配置项……',
    complianceTitle: '合规提醒',
    compliance:
      'ErraticGopher 仅限在取得书面授权的目标上使用。未经授权的探测、利用或破坏行为可能违法，使用前请阅读',
    disclaimerLink: '免责声明',
    complianceAfter: '。'
  }
})
</script>

<template>
  <div class="eg-home">
    <section class="eg-hero" aria-label="ErraticGopher">
      <div class="eg-hero-bg" aria-hidden="true">
        <span class="eg-hero-grid" />
        <span class="eg-hero-glow eg-hero-glow-a" />
        <span class="eg-hero-glow eg-hero-glow-b" />
      </div>
      <div class="eg-hero-inner">
        <div class="eg-hero-copy">
          <div class="eg-hero-brand">
            <img class="eg-hero-mark" :src="withBase('/product-logo.png')" :alt="t.logoAlt" width="56" height="56" />
            <p class="eg-hero-kicker">{{ t.kicker }}</p>
          </div>
          <h1 class="eg-hero-title">{{ t.title }}</h1>
          <p class="eg-hero-sub">{{ t.subtitle }}</p>
          <p class="eg-hero-lead">{{ t.lead }}</p>
          <div class="eg-hero-actions">
            <a class="eg-btn eg-btn-primary" :href="href('/quickstart')">{{ t.ctaStart }}</a>
            <a class="eg-btn eg-btn-ghost" :href="href('/intro')">{{ t.ctaDocs }}</a>
            <a class="eg-btn eg-btn-text" :href="href('/download')">{{ t.ctaDownload }}</a>
          </div>
        </div>
        <div class="eg-hero-visual">
          <SessionMock :locale="locale" />
        </div>
      </div>
      <a class="eg-hero-scroll" :href="href('/#eg-home-body')" @click="scrollToBody">
        <span>{{ t.scroll }}</span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
    </section>

    <div id="eg-home-body" class="eg-home-body">
      <div class="eg-facts" role="list">
        <div v-for="f in t.facts" :key="f.k" class="eg-fact" role="listitem">
          <div class="eg-fact-k">{{ f.k }}</div>
          <div class="eg-fact-v">{{ f.v }}</div>
        </div>
      </div>

      <div
        class="eg-search"
        role="button"
        tabindex="0"
        :aria-label="t.searchLabel"
      >
        <span class="eg-search-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </span>
        <span class="eg-search-text">{{ t.searchText }}</span>
        <span class="eg-search-kbd"><kbd>Ctrl</kbd><kbd>K</kbd></span>
      </div>

      <p class="eg-eyebrow">{{ t.whyEyebrow }}</p>
      <h2 class="eg-section-title">{{ t.whyTitle }}</h2>
      <p class="eg-section-sub">{{ t.whyLead }}</p>
      <div class="eg-grid eg-grid-4">
        <article v-for="c in t.cards" :key="c.t" class="eg-card">
          <h3 class="eg-card-title">{{ c.t }}</h3>
          <p class="eg-card-desc">{{ c.d }}</p>
        </article>
      </div>

      <p class="eg-eyebrow">{{ t.flowEyebrow }}</p>
      <h2 class="eg-section-title">{{ t.flowTitle }}</h2>
      <p class="eg-section-sub">{{ t.flowLead }}</p>
      <ol class="eg-flow">
        <li v-for="s in t.steps" :key="s.n" class="eg-flow-step">
          <span class="eg-flow-n">{{ s.n }}</span>
          <h3>{{ s.t }}</h3>
          <p>{{ s.d }}</p>
        </li>
      </ol>

      <p class="eg-eyebrow">{{ t.shotsEyebrow }}</p>
      <h2 class="eg-section-title">{{ t.shotsTitle }}</h2>
      <p class="eg-section-sub">{{ t.shotsLead }}</p>
      <div class="eg-shots">
        <figure
          v-for="s in t.shots"
          :key="s.src"
          class="eg-shot"
          :class="{ 'is-featured': s.featured }"
        >
          <img :src="withBase(s.src)" :alt="s.alt" loading="lazy" />
          <figcaption>{{ s.cap }}</figcaption>
        </figure>
      </div>

      <p class="eg-eyebrow">{{ t.startEyebrow }}</p>
      <h2 class="eg-section-title">{{ t.startTitle }}</h2>
      <p class="eg-section-sub">{{ t.startLead }}</p>
      <div class="eg-grid eg-grid-start">
        <a v-for="s in t.start" :key="s.href" class="eg-card eg-card-link" :href="href(s.href)">
          <h3 class="eg-card-title">{{ s.t }}</h3>
          <p class="eg-card-desc">{{ s.d }}</p>
        </a>
      </div>

      <aside class="eg-compliance">
        <strong>{{ t.complianceTitle }}</strong>
        <p>
          {{ t.compliance }}<a :href="href('/disclaimer')">{{ t.disclaimerLink }}</a>{{ t.complianceAfter }}
        </p>
      </aside>
    </div>
  </div>
</template>
