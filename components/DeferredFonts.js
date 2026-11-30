import { siteConfig } from '@/lib/config'
import { useEffect } from 'react'

/**
 * After first paint, keep a small homepage subset already started from
 * _document, then lazy-load the full Noto Sans SC CSS (the 15+ unicode-range
 * files) so article pages and new glyphs are covered without being on the
 * critical path.
 */
function injectStylesheet(href, id) {
  if (typeof document === 'undefined' || !href) {
    return
  }
  if (document.getElementById(id)) {
    return
  }
  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.href = href
  link.media = 'print'
  const ready = () => {
    link.media = 'all'
  }
  link.addEventListener('load', ready)
  document.head.appendChild(link)
  if (link.sheet) {
    ready()
  }
}

const DeferredFonts = () => {
  useEffect(() => {
    const urls = siteConfig('FONT_URL')
    const full = Array.isArray(urls) ? urls[0] : urls
    if (!full) {
      return
    }

    const loadFull = () => injectStylesheet(full, 'font-full-noto')

    // Article / non-home routes need broader coverage sooner.
    const path = window.location.pathname.replace(/\/+$/, '') || '/'
    const isHome = path === '/' || /^\/[a-z]{2}$/.test(path)

    let idleId
    const start = () => {
      if (isHome && 'requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(loadFull, { timeout: 4000 })
      } else if (isHome) {
        idleId = window.setTimeout(loadFull, 2000)
      } else {
        loadFull()
      }
    }

    if (document.readyState === 'complete') {
      start()
    } else {
      window.addEventListener('load', start, { once: true })
    }

    return () => {
      window.removeEventListener('load', start)
      if (typeof idleId === 'number') {
        window.clearTimeout(idleId)
        if (window.cancelIdleCallback) {
          window.cancelIdleCallback(idleId)
        }
      }
    }
  }, [])

  return null
}

export default DeferredFonts
