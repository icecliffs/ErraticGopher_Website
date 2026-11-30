import { defineConfig, type DefaultTheme } from 'vitepress'
import { product } from './product'

const searchZh: DefaultTheme.LocalSearchOptions['translations'] = {
  button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
  modal: {
    noResultsText: '未找到相关结果',
    resetButtonTitle: '清除查询条件',
    footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
  }
}

const searchKo: DefaultTheme.LocalSearchOptions['translations'] = {
  button: { buttonText: '문서 검색', buttonAriaLabel: '문서 검색' },
  modal: {
    noResultsText: '결과가 없습니다',
    resetButtonTitle: '검색어 지우기',
    footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' }
  }
}

function ui(opts: {
  nav: DefaultTheme.NavItem[]
  sidebar: DefaultTheme.Sidebar
  outline: string
  prev: string
  next: string
  top: string
  appearance: string
  light: string
  dark: string
  menu: string
  skipped: string
  footer: string
  copyright: string
  search?: DefaultTheme.LocalSearchOptions['translations']
}): DefaultTheme.Config {
  return {
    logo: '/product-logo.png',
    nav: opts.nav,
    sidebar: opts.sidebar,
    search: {
      provider: 'local',
      options: opts.search ? { translations: opts.search } : {}
    },
    outline: { level: [2, 3], label: opts.outline },
    docFooter: { prev: opts.prev, next: opts.next },
    returnToTopLabel: opts.top,
    darkModeSwitchLabel: opts.appearance,
    lightModeSwitchTitle: opts.light,
    darkModeSwitchTitle: opts.dark,
    sidebarMenuLabel: opts.menu,
    sidebarSkippedItemsLabel: opts.skipped,
    footer: {
      message: opts.footer,
      copyright: opts.copyright
    },
    externalLinkIcon: true
  }
}

const zhSidebar: DefaultTheme.Sidebar = [
  {
    text: '开始使用',
    items: [
      { text: '免责声明', link: '/disclaimer' },
      { text: '关于 ErraticGopher', link: '/intro' },
      { text: '下载与安装', link: '/download' },
      { text: '快速上手', link: '/quickstart' }
    ]
  },
  {
    text: '全局界面',
    items: [
      { text: '首页与项目', link: '/guide/project' },
      { text: '军团总览与智能体', link: '/guide/army' },
      { text: '指纹管理', link: '/guide/fingerprint' },
      { text: '漏洞库', link: '/guide/vulnmanager' },
      { text: '系统配置', link: '/guide/settings' },
      { text: '关于页面', link: '/guide/about' }
    ]
  },
  {
    text: '项目模块',
    items: [
      { text: '漏洞管理', link: '/guide/vulnreports' },
      { text: '漏洞测绘', link: '/guide/webcrawl' },
      { text: '空间扫描', link: '/guide/portscan' },
      { text: '空间测绘', link: '/guide/spacemap' },
      { text: '集权集控', link: '/guide/pam' },
      { text: '云上综合', link: '/guide/cloud' },
      { text: '数据处理', link: '/guide/dataprocess' },
      { text: '小程序反编译', link: '/guide/miniapp' }
    ]
  },
  {
    text: '进阶',
    items: [
      { text: 'Web 服务模式', link: '/advanced/webmode' },
      { text: '执行环境', link: '/advanced/docker' },
      { text: '排障', link: '/advanced/troubleshooting' },
      { text: '常见问题', link: '/faq' }
    ]
  }
]

const enSidebar: DefaultTheme.Sidebar = [
  {
    text: 'Get started',
    items: [
      { text: 'Disclaimer', link: '/en/disclaimer' },
      { text: 'About ErraticGopher', link: '/en/intro' },
      { text: 'Download and install', link: '/en/download' },
      { text: 'Quick start', link: '/en/quickstart' }
    ]
  },
  {
    text: 'Global UI',
    items: [
      { text: 'Home and projects', link: '/en/guide/project' },
      { text: 'Army overview and agent', link: '/en/guide/army' },
      { text: 'Fingerprints', link: '/en/guide/fingerprint' },
      { text: 'Vulnerability library', link: '/en/guide/vulnmanager' },
      { text: 'System settings', link: '/en/guide/settings' },
      { text: 'About page', link: '/en/guide/about' }
    ]
  },
  {
    text: 'Project modules',
    items: [
      { text: 'Vulnerability management', link: '/en/guide/vulnreports' },
      { text: 'Web mapping', link: '/en/guide/webcrawl' },
      { text: 'Port scan', link: '/en/guide/portscan' },
      { text: 'Space mapping', link: '/en/guide/spacemap' },
      { text: 'PAM / cluster control', link: '/en/guide/pam' },
      { text: 'Cloud suite', link: '/en/guide/cloud' },
      { text: 'Data processing', link: '/en/guide/dataprocess' },
      { text: 'Mini-program decompile', link: '/en/guide/miniapp' }
    ]
  },
  {
    text: 'Advanced',
    items: [
      { text: 'Web service mode', link: '/en/advanced/webmode' },
      { text: 'Execution environment', link: '/en/advanced/docker' },
      { text: 'Troubleshooting', link: '/en/advanced/troubleshooting' },
      { text: 'FAQ', link: '/en/faq' }
    ]
  }
]

const koSidebar: DefaultTheme.Sidebar = [
  {
    text: '시작하기',
    items: [
      { text: '면책 조항', link: '/ko/disclaimer' },
      { text: 'ErraticGopher 소개', link: '/ko/intro' },
      { text: '다운로드와 설치', link: '/ko/download' },
      { text: '빠른 시작', link: '/ko/quickstart' }
    ]
  },
  {
    text: '전역 인터페이스',
    items: [
      { text: '홈과 프로젝트', link: '/ko/guide/project' },
      { text: '군단 개요와 에이전트', link: '/ko/guide/army' },
      { text: '지문 관리', link: '/ko/guide/fingerprint' },
      { text: '취약점 라이브러리', link: '/ko/guide/vulnmanager' },
      { text: '시스템 설정', link: '/ko/guide/settings' },
      { text: '정보 페이지', link: '/ko/guide/about' }
    ]
  },
  {
    text: '프로젝트 모듈',
    items: [
      { text: '취약점 관리', link: '/ko/guide/vulnreports' },
      { text: '웹 매핑', link: '/ko/guide/webcrawl' },
      { text: '포트 스캔', link: '/ko/guide/portscan' },
      { text: '공간 매핑', link: '/ko/guide/spacemap' },
      { text: '집권/클러스터 제어', link: '/ko/guide/pam' },
      { text: '클라우드 스위트', link: '/ko/guide/cloud' },
      { text: '데이터 처리', link: '/ko/guide/dataprocess' },
      { text: '미니프로그램 디컴파일', link: '/ko/guide/miniapp' }
    ]
  },
  {
    text: '고급',
    items: [
      { text: '웹 서비스 모드', link: '/ko/advanced/webmode' },
      { text: '실행 환경', link: '/ko/advanced/docker' },
      { text: '문제 해결', link: '/ko/advanced/troubleshooting' },
      { text: '자주 묻는 질문', link: '/ko/faq' }
    ]
  }
]

export default defineConfig({
  base: process.env.DOCS_BASE || '/',
  title: product.name,
  cleanUrls: true,
  lastUpdated: false,
  appearance: true,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/product-favicon.png' }],
    [
      'script',
      {},
      "(function(){try{var m=location.hash.match(/accent=(\\w+)/);var a=m?m[1]:localStorage.getItem('eg-accent');if(a&&/^(crimson|cyan|green|violet|amber)$/.test(a))document.documentElement.dataset.accent=a}catch(e){}})()"
    ],
    ['meta', { name: 'theme-color', content: '#0a0f1c' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;600;700&display=swap'
      }
    ]
  ],

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: product.name,
      description: 'ErraticGopher 产品手册：安装、界面与作业流程。当前版本见关于页与 GitHub Releases。',
      themeConfig: ui({
        nav: [
          { text: '首页', link: '/' },
          { text: '快速上手', link: '/quickstart' },
          { text: '使用手册', link: '/intro' },
          { text: '免责声明', link: '/disclaimer' }
        ],
        sidebar: zhSidebar,
        outline: '本页目录',
        prev: '上一页',
        next: '下一页',
        top: '回到顶部',
        appearance: '外观',
        light: '切换到明亮模式',
        dark: '切换到暗黑模式',
        menu: '菜单',
        skipped: '已跳过的章节',
        footer: '仅限在取得书面授权的目标上使用',
        copyright: `Copyright © ${product.org}（${product.labZh}）`,
        search: searchZh
      })
    },
    en: {
      label: 'English',
      lang: 'en',
      title: product.name,
      description: 'ErraticGopher manual: install, UI, and workflow. See About and GitHub Releases for the current version.',
      themeConfig: ui({
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Quick start', link: '/en/quickstart' },
          { text: 'Manual', link: '/en/intro' },
          { text: 'Disclaimer', link: '/en/disclaimer' }
        ],
        sidebar: enSidebar,
        outline: 'On this page',
        prev: 'Previous',
        next: 'Next',
        top: 'Back to top',
        appearance: 'Appearance',
        light: 'Switch to light theme',
        dark: 'Switch to dark theme',
        menu: 'Menu',
        skipped: 'Skipped sections',
        footer: 'Use only on targets with written authorization',
        copyright: `Copyright © ${product.org} (${product.labEn})`
      })
    },
    ko: {
      label: '한국어',
      lang: 'ko',
      title: product.name,
      description: 'ErraticGopher 사용 설명서: 설치, UI, 작업 흐름. 현재 버전은 정보 페이지와 GitHub Releases를 확인하세요.',
      themeConfig: ui({
        nav: [
          { text: '홈', link: '/ko/' },
          { text: '빠른 시작', link: '/ko/quickstart' },
          { text: '사용 설명서', link: '/ko/intro' },
          { text: '면책 조항', link: '/ko/disclaimer' }
        ],
        sidebar: koSidebar,
        outline: '이 페이지',
        prev: '이전',
        next: '다음',
        top: '맨 위로',
        appearance: '모양',
        light: '밝은 테마로 전환',
        dark: '어두운 테마로 전환',
        menu: '메뉴',
        skipped: '건너뛴 섹션',
        footer: '서면 승인을 받은 대상에서만 사용',
        copyright: `Copyright © ${product.org} (${product.labKo})`,
        search: searchKo
      })
    }
  }
})
