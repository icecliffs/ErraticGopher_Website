import { defineConfig } from 'vitepress'

export default defineConfig({
  // 站点前缀。部署到授权中心时手册挂在 /docs/<产品 code>/ 下，
  // 因此构建必须带上这个前缀，否则产物里的资源会指向站点根 ——
  // 页面能打开但样式与脚本全 404（表现为"白屏 + 控制台一堆 404"）。
  //
  // 单独作为站点发布时留空即可（DOCS_BASE=/），所以默认值是 '/' 而不是写死。
  base: process.env.DOCS_BASE || '/',
  lang: 'zh-CN',
  title: 'ErraticGopher',
  description: '红队全链路自动化攻击平台 · 产品手册',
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
      { text: '使用文档', link: '/intro' },
      { text: '进阶使用', link: '/advanced/docker' },
      { text: '排障', link: '/advanced/troubleshooting' },
      { text: '常见问题', link: '/faq' }
    ],

    sidebar: [
      {
        text: '开始使用',
        items: [
          { text: '免责声明', link: '/disclaimer' },
          { text: '关于 ErraticGopher', link: '/intro' },
          { text: '下载与安装', link: '/download' },
          { text: '软件授权', link: '/license' },
          { text: '快速上手', link: '/quickstart' }
        ]
      },
      {
        text: '项目作业',
        base: '/guide/',
        items: [
          { text: '项目管理', link: 'project' },
          { text: '军团 ARMY', link: 'army' },
          { text: '漏洞管理', link: 'vulnreports' },
          { text: '资产扫描', link: 'portscan' },
          { text: '漏洞测绘', link: 'webcrawl' },
          { text: '目录与路径扫描', link: 'dirscan' },
          { text: '凭据模糊测试', link: 'credfuzz' },
          { text: '空间测绘', link: 'spacemap' },
          { text: '数据处理', link: 'dataprocess' },
          { text: '小程序分析', link: 'miniapp' }
        ]
      },
      {
        text: '平台模块',
        base: '/guide/',
        items: [
          { text: '桌宠黑泽', link: 'pet' },
          { text: '暗网情报检索', link: 'heize' },
          { text: '指纹管理', link: 'fingerprint' },
          { text: '漏洞库', link: 'vulnmanager' },
          { text: '北极星联动', link: 'polaris' }
        ]
      },
      {
        text: '进阶使用',
        base: '/advanced/',
        items: [
          { text: 'Kali 工具箱（Docker / WSL）', link: 'docker' },
          { text: '系统配置', link: 'settings' },
          { text: 'MCP 外部工具服务器', link: 'mcp' },
          { text: '消息通知', link: 'notify' },
          { text: '代理与网络出口', link: 'proxy' },
          { text: '无头浏览器与取证', link: 'browser' },
          { text: 'Web 服务与 gRPC 引擎', link: 'webmode' },
          { text: 'errcli 命令行', link: 'errcli' },
          { text: '架构与运行环境', link: 'architecture' }
        ]
      },
      {
        text: '参考',
        items: [
          { text: '常见问题', link: '/faq' },
          { text: '排障手册', link: '/advanced/troubleshooting' }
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
      message: '仅限在取得书面授权的目标上使用',
      copyright: 'Copyright © Gh0xE9'
    },

    externalLinkIcon: true
  }
})
