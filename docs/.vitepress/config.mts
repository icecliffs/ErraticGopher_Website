import { defineConfig } from 'vitepress'

export default defineConfig({
  base: process.env.DOCS_BASE || '/',
  lang: 'zh-CN',
  title: 'ErraticGopher',
  description: 'ErraticGopher NRX-1.2.1 产品手册：安装、界面与作业流程',
  cleanUrls: true,
  lastUpdated: false,
  appearance: true,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/logo.png' }],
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
        href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap'
      }
    ]
  ],

  themeConfig: {
    logo: '/logo.png',

    nav: [
      { text: '首页', link: '/' },
      { text: '快速上手', link: '/quickstart' },
      { text: '使用手册', link: '/intro' },
      { text: '免责声明', link: '/disclaimer' }
    ],

    sidebar: [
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
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          'button': { 'buttonText': '搜索文档', 'buttonAriaLabel': '搜索文档' },
          'modal': {
            'noResultsText': '未找到相关结果',
            'resetButtonTitle': '清除查询条件',
            'footer': {
              'selectText': '选择',
              'navigateText': '切换',
              'closeText': '关闭',
              'shortcuts': '快捷键'
            }
          }
        }
      }
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到明亮模式',
    darkModeSwitchTitle: '切换到暗黑模式',
    sidebarMenuLabel: '菜单',
    sidebarSkippedItemsLabel: '已跳过的章节',

    footer: {
      message: '仅限在取得书面授权的目标上使用 · NRX-1.2.1',
      copyright: 'Copyright © Gh0xE9（纵观熵辰实验室）'
    },

    externalLinkIcon: true
  }
})
