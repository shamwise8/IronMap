import { useEffect, useRef, useState } from 'react'
import { usePlayback } from './usePlayback.js'
import { RestScreen, SetScreen } from './WatchFace.jsx'

// CSS matrix that lays a w x h box onto four corners (top left, top right, bottom right, bottom left).
function onto(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3
  const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3
  const det = dx1 * dy2 - dx2 * dy1
  const g = (sx * dy2 - dx2 * sy) / det
  const k = (dx1 * sy - sx * dy1) / det
  const m = [
    (x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w,
    (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h,
    0, 0, 1, 0,
    x0, y0, 0, 1,
  ]
  return `matrix3d(${m.map((n) => n.toFixed(8)).join()})`
}

function PlayButton({ on, toggle, what }) {
  return (
    <button type="button" className="play" onClick={toggle} aria-label={`${on ? 'Pause' : 'Play'}: ${what}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={on ? 'M7 5h3.5v14H7zM13.500 5H17v14h-3.500z' : 'M8 5l11 7-11 7z'} fill="currentColor" />
      </svg>
    </button>
  )
}

// A rendered device photo with live screens laid over the glass.
// `shot` is { src, w, h, phone, watch }: the picture, its size, and the corners of each screen.
export function Stage({ shot, className = '', play, what, children }) {
  const [scale, setScale] = useState(0)
  const { box } = play

  useEffect(() => {
    const fit = new ResizeObserver(([e]) => setScale(e.contentRect.width / shot.w))
    fit.observe(box.current)
    return () => fit.disconnect()
  }, [box, shot.w])

  return (
    <div ref={box} className={`stage ${className}`} style={{ aspectRatio: `${shot.w} / ${shot.h}` }}>
      <div className="stage-in" style={{ width: shot.w, height: shot.h, transform: `scale(${scale})` }}>
        <img src={shot.src} alt="" width={shot.w} height={shot.h} />
        {children}
      </div>
      <PlayButton on={play.on} toggle={play.toggle} what={what} />
    </div>
  )
}

export function PhoneScreen({ corners, clip, label, playing, video }) {
  const own = useRef(null)
  const ref = video ?? own

  useEffect(() => {
    if (playing) ref.current.play().catch(() => {})
    else ref.current.pause()
  }, [playing, ref])

  return (
    <video
      ref={ref}
      className="on-glass phone-screen"
      style={{ transform: onto(390, 844, corners) }}
      src={clip.src}
      poster={clip.poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  )
}

// The face is drawn close to the size it is seen at, so its small text stays sharp.
export function WatchScreen({ corners, label, state }) {
  const pt = Math.round((corners[1][0] - corners[0][0]) / 20.8) / 10
  return (
    <div className="on-glass watch-screen" style={{ '--pt': `${pt}px`, transform: onto(208 * pt, 248 * pt, corners) }} role="img" aria-label={label}>
      <div aria-hidden="true">{state.rest ? <RestScreen done={state.set} left={state.left} /> : <SetScreen {...state} swap={state.set === 1} />}</div>
    </div>
  )
}

// One phone, one clip.
export function Phone({ shot, clip, label, className }) {
  const play = usePlayback()
  return (
    <Stage shot={shot} play={play} what={label} className={`phone ${className ?? ''}`}>
      <PhoneScreen corners={shot.phone} clip={clip} label={label} playing={play.playing} />
    </Stage>
  )
}
