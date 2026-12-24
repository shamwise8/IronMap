import { useEffect, useState } from 'react'

const REST = 120
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

function useRest() {
  const [left, setLeft] = useState(REST - 1)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : REST - 1)), 1000)
    return () => clearInterval(t)
  }, [])
  return left
}

function WatchBody({ label, children }) {
  return (
    <div className="watch" role="img" aria-label={label}>
      <div className="watch-face" aria-hidden="true">
        <span className="watch-clock">9:41</span>
        {children}
      </div>
    </div>
  )
}

// Drawn from the watch app's own set and rest screens.
export function WatchPair() {
  const left = useRest()
  return (
    <div className="watches">
      <WatchBody label="Apple Watch showing set 2 of 3 of barbell bench press, 9 reps at 80 kilograms, with a Done button">
        <b className="w-title">BARBELL BENCH PRESS</b>
        <small>SET 2 OF 3</small>
        <div className="w-reps"><i>−</i><b>9 reps</b><i>+</i></div>
        <strong className="w-weight">80.0 kg</strong>
        <div className="w-meta"><span>Crown adjusts</span><span className="red">♥ 118</span></div>
        <div className="w-actions"><span>SKIP</span><span>DONE</span></div>
      </WatchBody>
      <WatchBody label="Apple Watch showing the rest timer between sets">
        <small className="w-rest">REST</small>
        <span className="red">Barbell Bench Press</span>
        <small>2/3 done</small>
        <div className="w-timer"><i>−10</i><strong>{clock(left)}</strong><i>+10</i></div>
        <div className="bar"><div style={{ width: `${(left / REST) * 100}%` }} /></div>
        <span className="red">♥ 121</span>
      </WatchBody>
    </div>
  )
}

export function LockScreenTimer() {
  const left = useRest()
  return (
    <div className="live" role="img" aria-label="Rest timer on the iPhone lock screen">
      <div aria-hidden="true">
        <div className="live-row"><b>Barbell Bench Press</b><b className="red">Set 2/3</b></div>
        <div className="live-sub">Rest · 80kg × 9</div>
        <div className="bar"><div style={{ width: `${(left / REST) * 100}%` }} /></div>
        <div className="live-time">{clock(left)}</div>
      </div>
    </div>
  )
}
