// The Apple Watch app's own set and rest screens, redrawn from ActiveSetView.swift
// and RestTimerView.swift. Sizes are the app's points on a 46 mm watch (208 x 248).
import './watch.css'

const REST = 120
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export function SetScreen({ set = 1, reps = 9, swap = true, pressed = false }) {
  return (
    <div className="wf wf-set">
      <span className="wf-time">9:41</span>
      <b className="wf-name">BARBELL BENCH PRESS</b>
      <div className="wf-count">
        <span>SET {set} OF 3</span>
        <i>≡</i>
        {swap && <i>⇄</i>}
      </div>
      <div className="wf-reps"><i>−</i><b>{reps} reps</b><i>+</i></div>
      <strong className="wf-weight">80.0 kg</strong>
      <div className="wf-meta"><span>Crown adjusts</span><span>♥ 118</span></div>
      <div className="wf-actions"><span>SKIP</span><b className={pressed ? 'is-pressed' : ''}>DONE</b></div>
    </div>
  )
}

export function RestScreen({ done = 1, left = REST }) {
  return (
    <div className="wf wf-rest">
      <span className="wf-time">9:41</span>
      <b className="wf-label">REST</b>
      <span className="wf-ex">Barbell Bench Press</span>
      <span className="wf-done">{done}/3 done</span>
      <div className="wf-timer"><i>−10</i><strong>{clock(left)}</strong><i>+10</i></div>
      <div className="wf-bar"><div style={{ width: `${(left / REST) * 100}%` }} /></div>
      <span className="wf-heart">♥ 121</span>
      <b className="wf-skip">SKIP</b>
    </div>
  )
}
