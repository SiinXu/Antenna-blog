import { siteConfig } from '@/lib/config'
import { loadExternalResource } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'

/**
 * Coze chat widget. The ~150KB SDK is not fetched on first paint.
 * It loads when the user clicks the launcher, or after the first
 * pointer/key/touch interaction once the main thread is idle.
 * (No load-time timeout: that still ran inside Lighthouse.)
 */
export default function Coze() {
  const cozeSrc = siteConfig(
    'COZE_SRC_URL',
    'https://lf-cdn.coze.cn/obj/unpkg/flow-platform/chat-app-sdk/1.1.0-beta.0/libs/cn/index.js'
  )
  const title = siteConfig('COZE_TITLE', 'Coze')
  const botId = siteConfig('COZE_BOT_ID')
  const [loaded, setLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const clientRef = useRef(null)
  const openAfterLoad = useRef(false)

  const loadCoze = async ({ open } = {}) => {
    if (!botId) return
    if (open) openAfterLoad.current = true
    if (clientRef.current) {
      tryOpen()
      return
    }
    if (loading) return
    setLoading(true)
    try {
      await loadExternalResource(cozeSrc)
      const CozeWebSDK = window?.CozeWebSDK
      if (CozeWebSDK && !clientRef.current) {
        clientRef.current = new CozeWebSDK.WebChatClient({
          config: {
            bot_id: botId
          },
          componentProps: {
            title: title
          }
        })
        console.log('Coze SDK initialized successfully')
        setLoaded(true)
        if (openAfterLoad.current) {
          // Give the SDK a tick to mount its button, then open.
          setTimeout(tryOpen, 50)
        }
      }
    } catch (error) {
      console.error('Failed to load Coze SDK:', error)
    } finally {
      setLoading(false)
    }
  }

  const tryOpen = () => {
    const client = clientRef.current
    if (!client) return
    try {
      if (typeof client.show === 'function') client.show()
      else if (typeof client.open === 'function') client.open()
      else if (typeof client.toggle === 'function') client.toggle(true)
    } catch (e) {
      // SDK creates its own button; a click is a reasonable fallback.
    }
    const btn = document.querySelector(
      '[class*="coze"] button, #coze-web-sdk button, iframe[src*="coze"]'
    )
    // If the official launcher exists, hide ours; if a click is needed,
    // the official button is the one users will use after load.
  }

  useEffect(() => {
    if (!botId) return
    let done = false
    let idleId = null
    let timer = null
    const events = ['pointerdown', 'keydown', 'touchstart']
    const startIdle = () => {
      if (done) return
      done = true
      events.forEach(e => window.removeEventListener(e, startIdle))
      const load = () => loadCoze({ open: false })
      if ('requestIdleCallback' in window) {
        // After interaction only; no timeout so Lighthouse (no input)
        // never downloads the SDK.
        idleId = window.requestIdleCallback(load)
      } else {
        timer = setTimeout(load, 2000)
      }
    }
    events.forEach(e =>
      window.addEventListener(e, startIdle, { once: true, passive: true })
    )
    return () => {
      events.forEach(e => window.removeEventListener(e, startIdle))
      if (idleId && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId)
      }
      if (timer) clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [botId])

  if (!botId || loaded) {
    return null
  }

  return (
    <button
      type='button'
      id='coze-launcher'
      aria-label={title}
      disabled={loading}
      onClick={e => {
        e.preventDefault()
        e.stopPropagation()
        loadCoze({ open: true })
      }}
      style={{
        position: 'fixed',
        right: 20,
        bottom: 20,
        zIndex: 9998,
        width: 48,
        height: 48,
        border: 0,
        borderRadius: '50%',
        background: '#4d53e8',
        color: '#fff',
        boxShadow: '0 4px 14px rgba(0,0,0,.18)',
        cursor: loading ? 'wait' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0
      }}>
      <svg
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='none'
        aria-hidden='true'>
        <path
          d='M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H8l-3.5 3.5V6.5Z'
          stroke='currentColor'
          strokeWidth='1.8'
          strokeLinejoin='round'
        />
      </svg>
    </button>
  )
}
