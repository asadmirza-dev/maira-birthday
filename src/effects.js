import confetti from 'canvas-confetti'
const colors = ['#B497E0','#5B2E91','#E9DFFB','#ffffff','#f5c96b']
const base = { colors, disableForReducedMotion: true }
export const burst = () => confetti({ ...base, particleCount: 140, spread: 100, origin: { y: 0.65 } })
export const fireworks = () => {
  for (let i = 0; i < 6; i++) setTimeout(() => confetti({ ...base, particleCount: 70, spread: 360, startVelocity: 28, gravity: 0.7, shapes: ['circle','star'], origin: { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.3 } }), i * 350)
}
