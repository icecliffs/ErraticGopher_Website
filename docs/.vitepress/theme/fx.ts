/* ============================================================
   客户端交互：主题色切换 / 搜索唤起 / 滚动进度 / 滚动显现 / 打字机 / 计数器
   仅在浏览器端运行，SSR 安全；prefers-reduced-motion 下自动降级
   ============================================================ */

const STORAGE_KEY = 'eg-accent'
const ACCENT_IDS = /^(crimson|cyan|green|violet|amber)$/

export const ACCENTS: { id: string; name: string; hex: string }[] = [
  { id: 'crimson', name: 'CRIMSON', hex: '#e11d48' },
  { id: 'cyan', name: 'CYAN', hex: '#0e7490' },
  { id: 'green', name: 'NEON', hex: '#047857' },
  { id: 'violet', name: 'VIOLET', hex: '#6d28d9' },
  { id: 'amber', name: 'AMBER', hex: '#b45309' }
]

const reduceMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let io: IntersectionObserver | null = null

/* ---------- 主题色 ---------- */

function setAccent(id: string, persist = true): void {
  const def = ACCENTS.find((a) => a.id === id) || ACCENTS[0]
  document.documentElement.dataset.accent = def.id
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, def.id)
    } catch {
      /* ignore */
    }
  }
  const wrap = document.getElementById('eg-accent-switcher')
  if (wrap) {
    wrap.querySelectorAll<HTMLButtonElement>('.eg-accent-dots button').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.accent === def.id)
    })
    const nameEl = wrap.querySelector('.eg-accent-label b')
    if (nameEl) nameEl.textContent = def.name
  }
}

export function setupAccentSwitcher(): void {
  let initial = 'crimson'
  const m = location.hash.match(/accent=(\w+)/)
  if (m && ACCENT_IDS.test(m[1])) {
    initial = m[1]
    try {
      localStorage.setItem(STORAGE_KEY, initial)
    } catch {
      /* ignore */
    }
  } else {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && ACCENT_IDS.test(saved)) initial = saved
    } catch {
      /* ignore */
    }
  }
  document.documentElement.dataset.accent = initial

  if (!document.getElementById('eg-accent-switcher')) {
    const wrap = document.createElement('div')
    wrap.id = 'eg-accent-switcher'
    wrap.setAttribute('role', 'group')
    wrap.setAttribute('aria-label', '主题色切换')

    const label = document.createElement('span')
    label.className = 'eg-accent-label'
    label.innerHTML = 'ACCENT <i>//</i> <b></b>'

    const dots = document.createElement('div')
    dots.className = 'eg-accent-dots'
    for (const a of ACCENTS) {
      const b = document.createElement('button')
      b.type = 'button'
      b.title = a.name
      b.dataset.accent = a.id
      b.style.setProperty('--dot', a.hex)
      b.setAttribute('aria-label', `切换主题色 ${a.name}`)
      b.addEventListener('click', () => setAccent(a.id))
      dots.appendChild(b)
    }

    wrap.appendChild(label)
    wrap.appendChild(dots)
    document.body.appendChild(wrap)
  }

  setAccent(initial, false)
}

/* ---------- 阅读进度条 ---------- */

function setupProgress(): void {
  let bar = document.getElementById('eg-progress')
  if (!bar) {
    bar = document.createElement('div')
    bar.id = 'eg-progress'
    document.body.appendChild(bar)
  }
  const update = (): void => {
    const h = document.documentElement.scrollHeight - window.innerHeight
    const p = h > 0 ? Math.min(1, window.scrollY / h) : 0
    bar!.style.transform = `scaleX(${p})`
  }
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  update()
}

/* ---------- 首页搜索唤起 ---------- */

function openSearch(): void {
  const candidates = [
    '#docsearch',
    '.DocSearch-Button',
    '.VPNavBarSearch button',
    'button[aria-label*="搜索"]',
    'button[aria-label*="Search"]'
  ]
  for (const sel of candidates) {
    const el = document.querySelector<HTMLElement>(sel)
    if (el) {
      el.click()
      return
    }
  }
  /* 兜底：模拟 Ctrl/Cmd + K */
  const mod = navigator.platform.toLowerCase().includes('mac') ? 'metaKey' : 'ctrlKey'
  window.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'k', code: 'KeyK', [mod]: true, bubbles: true })
  )
  document.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'k', code: 'KeyK', [mod]: true, bubbles: true })
  )
}

function setupHomeSearch(): void {
  const box = document.querySelector<HTMLElement>('.eg-search')
  if (!box || box.dataset.fxDone) return
  box.dataset.fxDone = '1'
  box.setAttribute('role', 'button')
  box.setAttribute('tabindex', '0')
  box.setAttribute('aria-label', '搜索文档')
  box.addEventListener('click', openSearch)
  box.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openSearch()
    }
  })
}

/* ---------- 滚动显现 / 计数器 / 扰码 ---------- */

const GLYPHS = '!<>-_\\/[]{}=+*^?#@%&'

function scramble(el: HTMLElement): void {
  const orig = el.dataset.fxText ?? el.textContent ?? ''
  if (!orig) return
  el.dataset.fxText = orig
  const start = performance.now()
  const dur = 600
  const frame = (t: number): void => {
    const p = Math.min(1, (t - start) / dur)
    const reveal = Math.floor(orig.length * p)
    let out = orig.slice(0, reveal)
    for (let k = reveal; k < orig.length; k++) {
      out += orig[k] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    }
    el.textContent = out
    if (p < 1) requestAnimationFrame(frame)
    else el.textContent = orig
  }
  requestAnimationFrame(frame)
}

function animateCounter(numEl: HTMLElement): void {
  if (numEl.dataset.fxDone) return
  numEl.dataset.fxDone = '1'
  const raw = numEl.textContent || ''
  const m = raw.match(/^(\d+)(.*)$/)
  if (!m) return
  const target = parseInt(m[1], 10)
  const suffix = m[2]
  const start = performance.now()
  const dur = 900
  const frame = (t: number): void => {
    const p = Math.min(1, (t - start) / dur)
    const eased = 1 - Math.pow(1 - p, 3)
    numEl.textContent = Math.round(target * eased) + suffix
    if (p < 1) requestAnimationFrame(frame)
    else numEl.textContent = raw
  }
  requestAnimationFrame(frame)
}

/* ---------- Hero 打字机 ---------- */

function setupTyping(): void {
  const tag = document.querySelector<HTMLElement>('.VPHero .tagline')
  if (!tag || tag.dataset.fxDone) return
  tag.dataset.fxDone = '1'
  const text = tag.textContent || ''
  if (!text) return
  tag.textContent = ''
  tag.classList.add('fx-typing')
  let i = 0
  const step = (): void => {
    i += 1 + Math.floor(Math.random() * 2)
    tag.textContent = text.slice(0, i)
    if (i < text.length) setTimeout(step, 12 + Math.random() * 26)
    else setTimeout(() => tag.classList.remove('fx-typing'), 1200)
  }
  setTimeout(step, 350)
}

/* ---------- 页面级装配 ---------- */

export function setupPageFX(): void {
  if (typeof document === 'undefined') return

  setupHomeSearch()

  if (reduceMotion()) {
    document.querySelectorAll<HTMLElement>('.fx').forEach((el) => el.classList.add('fx-in'))
    return
  }

  io?.disconnect()
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        el.classList.add('fx-in')
        if (el.classList.contains('eg-stat')) {
          const num = el.querySelector<HTMLElement>('.eg-stat-num')
          if (num) animateCounter(num)
        }
        if (el.classList.contains('eg-eyebrow') && !el.closest('.eg-home')) scramble(el)
        io?.unobserve(el)
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
  )

  const targets = document.querySelectorAll<HTMLElement>(
    [
      '.eg-card',
      '.eg-stat',
      '.eg-step',
      '.eg-eyebrow',
      '.eg-section-title',
      '.eg-ticker',
      '.eg-fact',
      '.eg-flow-step',
      '.eg-shot',
      '.eg-compliance'
    ].join(',')
  )
  let i = 0
  targets.forEach((el) => {
    if (el.closest('.eg-home')) return
    el.classList.add('fx')
    el.style.setProperty('--fx-d', `${Math.min(i++ % 8, 6) * 55}ms`)
    io?.observe(el)
  })

  if (document.querySelector('.VPHero') && !document.querySelector('.eg-home')) setupTyping()
}

export function setupGlobalFX(): void {
  setupProgress()
  setupAccentSwitcher()
}
