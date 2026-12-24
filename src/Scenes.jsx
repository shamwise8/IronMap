import { useEffect, useRef, useState } from 'react'
import { PhoneScreen, Stage, WatchScreen } from './Device.jsx'
import { usePlayback } from './usePlayback.js'

// When the rest timer ticks in the "set" recording, in seconds, so the Watch can follow the phone.
const LOGGED = [
  { at: 2.6, ticks: [3.03, 3.57, 3.87, 4.4, 4.9, 5.4, 5.87] },
  { at: 6.1, ticks: [6.57, 6.9, 7.27, 7.8, 8.2, 8.63, 9.13, 9.57, 10.03, 10.53] },
]

function atPhoneTime(t) {
  const i = LOGGED.findLastIndex((s) => t >= s.at)
  if (i < 0) return { set: 1, reps: t < 1.1 ? 9 : 10, left: 0 }
  return { rest: true, set: i + 1, left: 120 - LOGGED[i].ticks.filter((x) => t >= x).length }
}

// iPhone and Apple Watch in the same workout: what gets logged on one shows up on the other.
export function Together({ shot, clip, className }) {
  const play = usePlayback()
  const video = useRef(null)
  const [state, setState] = useState(() => atPhoneTime(2.8))

  useEffect(() => {
    if (!play.playing) return
    const id = setInterval(() => {
      const next = atPhoneTime(video.current.currentTime)
      setState((s) => (s.rest === next.rest && s.set === next.set && s.reps === next.reps && s.left === next.left ? s : next))
    }, 80)
    return () => clearInterval(id)
  }, [play.playing])

  return (
    <Stage shot={shot} play={play} what="the workout on iPhone and Apple Watch" className={className}>
      <PhoneScreen
        corners={shot.phone}
        clip={clip}
        video={video}
        playing={play.playing}
        label="IronMap on iPhone: logging two sets of barbell bench press while the rest timer runs"
      />
      <WatchScreen corners={shot.watch} state={state} label="IronMap on Apple Watch, following the same workout" />
    </Stage>
  )
}

// One set on the Watch: add a rep, tap Done, rest starts. Times in tenths of a second.
function atWatchTime(n) {
  if (n < 38) return { set: 2, reps: n < 18 ? 8 : 9, pressed: n > 34 }
  return { rest: true, set: 2, left: 120 - Math.floor((n - 38) / 10) }
}

export function WatchSet({ shot, className }) {
  const play = usePlayback()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!play.playing) return
    const id = setInterval(() => setN((x) => (x + 1) % 130), 100)
    return () => clearInterval(id)
  }, [play.playing])

  return (
    <Stage shot={shot} play={play} what="logging a set on Apple Watch" className={className}>
      <WatchScreen
        corners={shot.watch}
        state={atWatchTime(n)}
        label="IronMap on Apple Watch: set 2 of 3 of barbell bench press at 80 kilograms, then the rest timer"
      />
    </Stage>
  )
}
