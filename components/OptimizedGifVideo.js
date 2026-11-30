import Head from 'next/head'
import { useEffect, useRef, useState } from 'react'

/**
 * Drop-in replacement for an animated GIF <img>: a WebP poster first
 * (this is the LCP element), then a muted looping MP4 after the user
 * interacts (tap / click / key). The video file is not fetched during
 * first paint, so Lighthouse LCP stays on the poster.
 */
export default function OptimizedGifVideo({
  media,
  alt,
  className,
  style,
  id,
  title,
  onClick,
  priority = false,
  zoomable = false,
  intrinsicSize = false
}) {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: priority ? '0px' : '200px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [priority])

  useEffect(() => {
    // Start the video only after user intent. LCP stays on the poster
    // because LCP is locked by the first tap/click/key. A load/idle
    // timeout would still fire inside Lighthouse and let the video
    // steal LCP with several seconds of render delay.
    let done = false
    const events = ['pointerdown', 'keydown', 'touchstart']
    const allow = () => {
      if (done) return
      done = true
      events.forEach(e => window.removeEventListener(e, allow))
      setAllowed(true)
    }
    events.forEach(e =>
      window.addEventListener(e, allow, { once: true, passive: true })
    )
    return () => events.forEach(e => window.removeEventListener(e, allow))
  }, [])

  useEffect(() => {
    const el = videoRef.current
    if (allowed && inView && el) {
      el.load()
      const p = el.play && el.play()
      if (p && p.catch) p.catch(() => {})
    }
  }, [allowed, inView])

  const handleClick = e => {
    if (typeof onClick === 'function') return onClick(e)
    if (zoomable && videoRef.current && videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen().catch(() => {})
    }
  }

  const boxStyle = {
    aspectRatio: `${media.width} / ${media.height}`,
    ...(zoomable ? { cursor: 'zoom-in' } : {}),
    ...style
  }
  const showVideo = allowed && inView

  return (
    <>
      {priority && media?.poster && (
        <Head>
          <link rel='preload' as='image' href={media.poster} />
        </Head>
      )}
      {/* Poster stays in the tree; it is hidden only after interaction,
          when LCP is already locked. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={media.poster}
        alt={alt || ''}
        title={title || alt}
        id={showVideo ? undefined : id}
        className={`gif-video gif-video-poster ${className || ''}`}
        style={{
          ...boxStyle,
          ...(showVideo ? { display: 'none' } : {})
        }}
        width={intrinsicSize ? media.width : undefined}
        height={intrinsicSize ? media.height : undefined}
        fetchPriority={priority ? 'high' : undefined}
        decoding='async'
        onClick={handleClick}
      />
      {showVideo && (
        <video
          ref={videoRef}
          id={id}
          title={title || alt}
          aria-label={alt}
          className={`gif-video ${className || ''}`}
          style={boxStyle}
          poster={media.poster}
          width={intrinsicSize ? media.width : undefined}
          height={intrinsicSize ? media.height : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload='none'
          onClick={handleClick}>
          <source src={media.src} type='video/mp4' />
        </video>
      )}
    </>
  )
}
