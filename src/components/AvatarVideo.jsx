import {useEffect, useRef, useState} from 'react'
import {useInView} from 'framer-motion'
import {Play, Pause, Volume2, VolumeX, Maximize, RotateCcw} from 'lucide-react'
import {music, party} from '../audio'
import './video.css'

export default function AvatarVideo({muted, setMuted}) {
  const video = useRef(), box = useRef(), resume = useRef(false)
  const visible = useInView(box, {amount: 0.5})
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [length, setLength] = useState(0)
  const [missing, setMissing] = useState(false)
  const start = () => video.current.play().catch(() => {})
  const toggle = () => video.current.paused ? start() : video.current.pause()
  useEffect(() => { if (visible) start(); else video.current.pause() }, [visible])
  const full = () => video.current.requestFullscreen ? video.current.requestFullscreen() : video.current.webkitEnterFullscreen?.()
  return <section className="vs">
    
    <h2 className="vt">A Birthday Message for You</h2>
    <div ref={box} className="vf">
      <div className="sc">
        <video ref={video} src="/videos/maira-birthday.mp4" playsInline preload="metadata" muted={muted} onClick={toggle}
          onPlay={() => { resume.current = !music.paused; setPlaying(true); music.pause(); party.pause() }}
          onPause={() => { setPlaying(false); if (resume.current) music.play().catch(() => {}) }}
          onTimeUpdate={e => setTime(e.target.currentTime)}
          onLoadedMetadata={e => setLength(e.target.duration)}
          onError={() => setMissing(true)}/>
        {missing ? <div className="ov ph"><b>Your birthday video is coming soon</b><span>A special message, made just for you.</span></div>
          : !playing && <button className="ov" style={{background: 'transparent', border: 0}} onClick={start} aria-label="Play video"><span className="big flex items-center justify-center"><Play fill="currentColor"/></span></button>}
      </div>
      {!missing && <div className="flex items-center gap-3 p-3 text-white">
        <button onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause size={20}/> : <Play size={20}/>}</button>
        <button onClick={() => { video.current.currentTime = 0; start() }} aria-label="Restart"><RotateCcw size={20}/></button>
        <input type="range" aria-label="Seek" className="min-w-0 flex-1 accent-lav" min="0" max={length || 0} step="0.1" value={time} onChange={e => { video.current.currentTime = +e.target.value; setTime(+e.target.value) }}/>
        <button onClick={() => setMuted(!muted)} aria-label="Mute or unmute">{muted ? <VolumeX size={20}/> : <Volume2 size={20}/>}</button>
        <button onClick={full} aria-label="Full screen"><Maximize size={20}/></button>
      </div>}
    </div>
  </section>
}
