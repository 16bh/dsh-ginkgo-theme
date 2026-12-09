window.__ModuleLoader__.load({
  id: 'dsh-ginkgo-theme',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const id = 'dsh-ginkgo-theme'
    const scope = 'body[data-dsh-ginkgo-theme]'
    // AppFrame has no public frame slot. The CSS module keys survive build hash changes.
    const frame = '[class$="_frame"]:has(> [class$="_centerCol"])'
    const column = frame + ' > [class$="_centerCol"]'
    const settingsKey = 'dsh.ginkgo-theme'
    const motionQuery = '(prefers-reduced-motion: reduce)'
    const maxSettledLeaves = 10

    const palette = {
      '--dsw-alias-bg-base': { light: '#f8e8b4', dark: '#2c2216' },
      '--dsw-alias-bg-elevated': { light: '#faedc8', dark: '#35291b' },
      '--dsw-alias-bg-module-platform': { light: '#f4dda1', dark: '#3b2e1c' },
      '--dsw-alias-markdown-inline-code': { light: '#edcf89', dark: '#503b25' },
      '--dsw-alias-markdown-code-block': { light: '#f7e5b5', dark: '#30251a' },
      '--dsw-alias-markdown-code-block-banner': { light: '#ebd093', dark: '#3c2e20' },
      '--dsw-specific-input-major': { light: '#f8e8b9', dark: '#3a2c1d' },
      '--dsw-alias-label-primary': { light: '#38271a', dark: '#fbebc4' },
      '--dsw-alias-label-primary-bluish': { light: '#38271a', dark: '#fbebc4' },
      '--dsw-alias-label-secondary': { light: '#5c4329', dark: '#e3cba3' },
      '--dsw-alias-label-tertiary': { light: '#63492c', dark: '#d2b98f' },
      '--dsw-alias-border-l2': { light: '#ae844b66', dark: '#d7ad6852' },
      '--dsw-alias-border-l3': { light: '#a57a426c', dark: '#d7ad6861' },
      '--dsw-specific-sidebar-fill': { light: '#f1d99c', dark: '#302418' },
      '--dsw-specific-sidebar-nav-item-active': { light: '#e9c679', dark: '#5d4428' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: '#97621c', dark: '#e1b771' },
      '--dsw-specific-bubble': { light: '#efd390', dark: '#4b3520' },
      '--dsw-specific-bubble-highlight': { light: '#e9c779', dark: '#644627' },
      '--dsw-menu-surface-fill': { light: '#faedcef5', dark: '#3c2d1ff5' },
      '--dsw-specific-menu': { light: '#faedce', dark: '#3c2d1f' },
      '--dsw-alias-state-business-primary': { light: '#84531c', dark: '#e2b76d' },
    }

    function styles(grove) {
      return [
        scope + ' ' + frame + ' {',
        '  --ginkgo-sidebar: linear-gradient(175deg, #f4d791cf, #f7e3acdf 38%, #f2daa1cc 62%, #eac570a6);',
        '  --ginkgo-reading: radial-gradient(ellipse 74% 69% at 40% 45%, #f8e5a9f2 0%, #f8e5a9e8 35%, #f5de9bc9 60%, #efcc7780 81%, #efcb6730 100%);',
        '  --ginkgo-chrome: #f7e2aaba;',
        '  --ginkgo-composer: #f9e9bdf5;',
        '  background: url(' + JSON.stringify(grove) + ') center / cover no-repeat var(--dsw-alias-bg-base);',
        '}',
        scope + '[data-ds-dark-theme] ' + frame + ' {',
        '  --ginkgo-sidebar: linear-gradient(175deg, #2d2115e8, #302319ed 55%, #281c10d9);',
        '  --ginkgo-reading: radial-gradient(ellipse 78% 75% at 42% 44%, #2a1e12fa 0%, #2a1e12f5 38%, #2d2114e8 62%, #302113d1 83%, #2e1d0fae 100%);',
        '  --ginkgo-chrome: #2b1f14d9;',
        '  --ginkgo-composer: #332617f5;',
        '}',
        scope + ' ' + frame + ' > [class$="_sidebarCol"] { background: var(--ginkgo-sidebar); }',
        scope + ' ' + frame + ' > [class$="_sidebarCol"] > [class$="_root"],',
        scope + ' ' + frame + ' > [class$="_sidebarCol"] [data-slot="sidebar"] {',
        '  background: transparent;',
        '}',
        scope + ' ' + column + ' { position: relative; background: var(--ginkgo-reading); }',
        scope + ' ' + column + ' [class$="_root"][data-phase] { background: transparent; }',
        scope + ' ' + column + ' [data-slot="conversation.header"] > header { background-color: var(--ginkgo-chrome); }',
        scope + ' ' + column + ' [data-composer-card] {',
        '  --dsw-alias-button-info-fill: #88571f;',
        '  --dsw-alias-button-info-hover: #724616;',
        '  background: var(--ginkgo-composer);',
        '}',
        scope + ' .dsh-ginkgo-leaf-layer {',
        '  position: absolute; inset: 0;',
        '  overflow: hidden; pointer-events: none; user-select: none;',
        '}',
        scope + ' .dsh-ginkgo-leaf-layer img {',
        '  position: absolute; top: 0; left: 0; height: auto;',
        '  opacity: 0; filter: saturate(0.87) brightness(1.05);',
        '}',
        '@media (prefers-reduced-motion: reduce) {',
        '  ' + scope + ' .dsh-ginkgo-leaf-layer { display: none; }',
        '}',
        '.dsh-ginkgo-setting { display: grid; gap: 5px; color: var(--dsw-alias-label-primary); }',
        '.dsh-ginkgo-setting p { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; }',
        '.dsh-ginkgo-setting label { display: flex; align-items: center; gap: 8px; width: fit-content; cursor: pointer; }',
        '.dsh-ginkgo-setting input { accent-color: var(--dsw-alias-state-business-primary); }',
        scope + ' [role="presentation"]:has(> [data-shortcut-modal="settings"]) {',
        '  --dsw-alias-bg-layer-1: #fcf0cc;',
        '  --dsw-alias-bg-layer-2: #f6e5b6;',
        '  --dsw-alias-bg-layer-3: #efdaa3;',
        '  --dsw-alias-bg-layer-4: #ecd098;',
        '}',
        scope + '[data-ds-dark-theme] [role="presentation"]:has(> [data-shortcut-modal="settings"]) {',
        '  --dsw-alias-bg-layer-1: #3d2e1e;',
        '  --dsw-alias-bg-layer-2: #332719;',
        '  --dsw-alias-bg-layer-3: #41301f;',
        '  --dsw-alias-bg-layer-4: #493622;',
        '}',
      ].join('\n')
    }

    function mountLeaves(source) {
      const motion = window.matchMedia(motionQuery)
      let stage
      let timer
      let pendingFrame
      let flight
      let settled = []
      let previousStartX

      const random = (min, max) => min + Math.random() * (max - min)

      function transform([x, y, degrees], scaleX = 1, scaleY = 1) {
        return 'translate(' + stage.clientWidth * x / 100 + 'px, ' + stage.clientHeight * y / 100 + 'px) ' +
          'translate(-50%, -50%) rotate(' + degrees + 'deg) scale(' + scaleX + ', ' + scaleY + ')'
      }

      function stopFlight() {
        clearTimeout(timer)
        if (!flight) return
        flight.animation.onfinish = null
        flight.animation.cancel()
        flight.leaf.remove()
        flight = undefined
      }

      function schedule(min = 9000, max = 12000) {
        clearTimeout(timer)
        if (stage?.parentElement?.clientWidth >= 660 && !motion.matches && !document.hidden) {
          timer = setTimeout(drop, random(min, max))
        }
      }

      function sideBands() {
        const composer = stage.parentElement.querySelector('[data-composer-card]')
        if (!composer?.getClientRects().length) return []
        const area = stage.getBoundingClientRect()
        const card = composer.getBoundingClientRect()
        // Leave room for the rotated leaf on both sides of the composer and transcript.
        const clearance = 21
        const left = Math.min(220, card.left - area.left - clearance)
        const right = Math.max(area.width - 220, card.right - area.left + clearance)
        return [[clearance, left], [right, area.width - clearance]]
          .filter(([minimum, maximum]) => maximum - minimum >= 24)
      }

      function drop() {
        schedule()
        if (flight || !stage?.isConnected || motion.matches || document.hidden || stage.parentElement.clientWidth < 660) return
        const bands = sideBands()
        if (bands.length === 0) return

        let band = Math.floor(random(0, bands.length))
        let startX = random(...bands[band])
        if (bands.length === 2 && Math.abs(startX - previousStartX) < 36) {
          band = 1 - band
          startX = random(...bands[band])
        }
        previousStartX = startX
        const [minimum, maximum] = bands[band]
        const startY = random(5, 19)
        const landingX = random(minimum, maximum)
        const landingY = random(94, 97.5)
        const sway = Math.min(random(10, 28), (maximum - minimum) / 3)
        const direction = random(0, 1) < 0.5 ? -1 : 1
        const landingOpacity = random(0.72, 0.82)
        const percentX = x => x * 100 / stage.clientWidth
        const point = [percentX(landingX), landingY, random(-68, 68)]
        const end = transform(point, 1, 0.48)

        function pose(progress, swing, rotation, scaleX = 1) {
          const x = startX + (landingX - startX) * progress + swing * sway * direction
          const y = startY + (landingY - startY) * progress
          return transform([percentX(Math.max(minimum, Math.min(maximum, x))), y, rotation * direction], scaleX)
        }

        const leaf = document.createElement('img')
        leaf.src = source
        leaf.alt = ''
        leaf.decoding = 'async'
        leaf.style.width = random(18, 25) + 'px'
        stage.append(leaf)
        const animation = leaf.animate([
          { transform: pose(0, 0, -25, 0.92), opacity: 0, offset: 0 },
          { transform: pose(0.13, 0.65, 30), opacity: 0.88, offset: 0.15 },
          { transform: pose(0.34, -1, -36, 0.49), opacity: 0.86, offset: 0.36 },
          { transform: pose(0.59, 1, 32), opacity: 0.86, offset: 0.60 },
          { transform: pose(0.81, -0.55, -25, 0.62), opacity: 0.83, offset: 0.82 },
          { transform: end, opacity: landingOpacity, offset: 1 },
        ], { duration: random(6300, 8000), fill: 'both', easing: 'ease-in-out' })
        flight = { leaf, animation }
        animation.onfinish = () => {
          leaf.style.transform = end
          leaf.style.opacity = String(landingOpacity)
          animation.cancel()
          if (settled.length >= maxSettledLeaves) settled.shift().leaf.remove()
          settled.push({ leaf, point })
          flight = undefined
        }
      }

      function refreshMotion() {
        stopFlight()
        const bands = stage?.isConnected ? sideBands() : []
        settled = settled.filter(({ leaf, point }) => {
          const x = stage.clientWidth * point[0] / 100
          if (bands.some(([minimum, maximum]) => x >= minimum && x <= maximum)) {
            leaf.style.transform = transform(point, 1, 0.48)
            return true
          }
          leaf.remove()
          return false
        })
        schedule(1500, 2500)
      }

      const resize = new ResizeObserver(refreshMotion)

      function mountStage() {
        pendingFrame = undefined
        const currentColumn = document.querySelector(column)
        if (stage?.parentElement === currentColumn && currentColumn?.isConnected) return
        stopFlight()
        resize.disconnect()
        stage?.remove()
        stage = undefined
        settled = []
        previousStartX = undefined
        if (!currentColumn) return
        stage = document.createElement('div')
        stage.className = 'dsh-ginkgo-leaf-layer'
        stage.setAttribute('aria-hidden', 'true')
        currentColumn.prepend(stage)
        resize.observe(currentColumn)
        schedule(1500, 2500)
      }

      // Main panel and sidebar layout changes can replace AppFrame.
      const observer = new MutationObserver(() => {
        if (!stage?.isConnected && pendingFrame === undefined) {
          pendingFrame = requestAnimationFrame(mountStage)
        }
      })
      observer.observe(document.body, { childList: true, subtree: true })
      motion.addEventListener('change', refreshMotion)
      document.addEventListener('visibilitychange', refreshMotion)
      mountStage()

      return () => {
        observer.disconnect()
        resize.disconnect()
        cancelAnimationFrame(pendingFrame)
        motion.removeEventListener('change', refreshMotion)
        document.removeEventListener('visibilitychange', refreshMotion)
        stopFlight()
        stage?.remove()
      }
    }

    function readPreferences() {
      try {
        const saved = JSON.parse(localStorage.getItem(settingsKey))
        return { enabled: saved?.enabled !== false, leaves: saved?.leaves !== false }
      } catch {
        return { enabled: true, leaves: true }
      }
    }

    return {
      inject: ['slots', 'theme'],
      apply(ctx) {
        let preferences = readPreferences()
        let removePalette
        let removeLeaves
        const listeners = new Set()

        function applyPreferences() {
          if (preferences.enabled && !removePalette) removePalette = ctx.theme.overrideTokens(id, palette)
          if (!preferences.enabled && removePalette) {
            removePalette()
            removePalette = undefined
          }
          document.body.toggleAttribute('data-dsh-ginkgo-theme', preferences.enabled)
          const animate = preferences.enabled && preferences.leaves
          if (animate && !removeLeaves) removeLeaves = mountLeaves(new URL('skin-assets/' + id + '/leaf.webp', document.baseURI).href)
          if (!animate && removeLeaves) {
            removeLeaves()
            removeLeaves = undefined
          }
        }

        function setPreference(key, value) {
          preferences = { ...preferences, [key]: value }
          try { localStorage.setItem(settingsKey, JSON.stringify(preferences)) } catch {}
          applyPreferences()
          for (const listener of listeners) listener(preferences)
        }

        function SettingsRow() {
          const [current, setCurrent] = React.useState(preferences)
          React.useEffect(() => {
            listeners.add(setCurrent)
            return () => listeners.delete(setCurrent)
          }, [])
          const chinese = document.documentElement.lang.toLowerCase().startsWith('zh') ||
            (!document.documentElement.lang && navigator.language.toLowerCase().startsWith('zh'))
          return h('div', { className: 'dsh-ginkgo-setting' },
            h('strong', null, chinese ? '银杏小径' : 'Ginkgo Walk'),
            h('label', null, h('input', {
              type: 'checkbox',
              checked: current.enabled,
              onChange: event => setPreference('enabled', event.target.checked),
            }), chinese ? '启用银杏主题' : 'Enable ginkgo theme'),
            h('label', null, h('input', {
              type: 'checkbox',
              checked: current.leaves,
              disabled: !current.enabled,
              onChange: event => setPreference('leaves', event.target.checked),
            }), chinese ? '银杏叶飘落' : 'Falling ginkgo leaves'),
            h('p', null, chinese ? '约每 9–12 秒出现一片，6.3–8 秒落地。遵循系统的减少动态效果设置。' :
              'One leaf appears every 9–12 seconds and lands in 6.3–8 seconds. Follows your system reduced motion setting.'))
        }

        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.plugin = id
          style.textContent = styles(new URL('skin-assets/' + id + '/grove.webp', document.baseURI).href)
          document.head.append(style)
          applyPreferences()
          return () => {
            removeLeaves?.()
            removePalette?.()
            document.body.removeAttribute('data-dsh-ginkgo-theme')
            style.remove()
          }
        }, 'ginkgo theme appearance')

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id,
          order: 11,
        }, SettingsRow))
      },
    }
  },
})
