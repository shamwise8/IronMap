import { useEffect, useRef, useState } from 'react'

const wantsStill = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true

// Plays only while on screen. Stays still for people who ask for less motion or less data.
export function usePlayback() {
  const box = useRef(null)
  const [visible, setVisible] = useState(false)
  const [on, setOn] = useState(() => !wantsStill())

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    seen.observe(box.current)
    return () => seen.disconnect()
  }, [])

  return { box, playing: visible && on, on, toggle: () => setOn(!on) }
}
