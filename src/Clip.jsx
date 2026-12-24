import { useEffect, useRef, useState } from 'react'

const wantsStill = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true

// A muted, looping screen recording. It loads and plays only while on screen,
// and stays a still image for people who ask for less motion or less data.
export function Clip({ src, poster, label, width = 600, height = 1298, sound = false, eager = false }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const stopped = useRef(false) // paused on purpose, so scrolling back doesn't restart it

  useEffect(() => {
    const v = ref.current
    stopped.current = wantsStill()
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause()
        else if (!stopped.current) v.play().catch(() => {})
      },
      { threshold: 0.35 },
    )
    seen.observe(v)
    return () => seen.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    stopped.current = !v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <div className="clip">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted={muted}
        loop
        playsInline
        preload={eager ? 'metadata' : 'none'}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="clip-controls">
        {sound && (
          <button type="button" onClick={() => setMuted(!muted)} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
              <path d={muted ? 'M16.500 9.500l5 5m0-5l-5 5' : 'M16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
        <button type="button" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} video: ${label}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={playing ? 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' : 'M8 5l11 7-11 7z'} fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export function Phone(props) {
  return (
    <div className="phone">
      <Clip {...props} />
    </div>
  )
}
