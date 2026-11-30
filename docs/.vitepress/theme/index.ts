import DefaultTheme from 'vitepress/theme'
import { defineComponent, h } from 'vue'
import { useData } from 'vitepress'
import './custom.css'
import './home.css'
import { setupGlobalFX, setupPageFX } from './fx'
import HomePage from './components/HomePage.vue'

export default {
  extends: DefaultTheme,
  Layout: defineComponent({
    name: 'EgLayout',
    setup() {
      const { frontmatter } = useData()
      return () =>
        h(DefaultTheme.Layout, null, {
          'home-hero-before': () =>
            frontmatter.value.layout === 'home' ? h(HomePage) : null
        })
    }
  }),
  enhanceApp(ctx) {
    DefaultTheme.enhanceApp?.(ctx)
    ctx.app.component('HomePage', HomePage)
    if (typeof window === 'undefined') return

    const boot = () => {
      setupGlobalFX()
      setupPageFX()
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot, { once: true })
    } else {
      boot()
    }

    if (ctx.router) {
      ctx.router.onAfterRouteChanged = () => {
        window.scrollTo({ top: 0 })
        setupPageFX()
      }
    }
  }
}
