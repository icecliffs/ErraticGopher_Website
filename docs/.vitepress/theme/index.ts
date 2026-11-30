import DefaultTheme from 'vitepress/theme'
import './custom.css'
import { setupGlobalFX, setupPageFX } from './fx'

export default {
  ...DefaultTheme,
  enhanceApp(ctx) {
    DefaultTheme.enhanceApp?.(ctx)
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
