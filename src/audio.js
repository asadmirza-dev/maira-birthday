// Replace the files in public/audio with your own (keep names, or change paths here)
export const music = new Audio('/audio/background.wav')
export const party = new Audio('/audio/celebration.wav')
music.loop = true
music.volume = 0.35
export const play = (a) => { a.currentTime = a === party ? 0 : a.currentTime; a.play().catch(() => {}) }
