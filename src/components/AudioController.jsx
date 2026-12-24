import {useEffect} from 'react'
import {music} from '../audio'
// Tries to play on load; browsers that block it start on the first tap or key press
export default function AudioController() {
  useEffect(() => {
    const start = () => music.play().catch(() => {})
    start()
    const events = ['pointerdown', 'keydown']
    events.forEach(e => window.addEventListener(e, start, {once: true}))
    return () => events.forEach(e => window.removeEventListener(e, start))
  }, [])
  return null
}
