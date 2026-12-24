import {useState} from 'react'
import Intro from './components/Intro'
import BirthdayReveal from './components/BirthdayReveal'
import AvatarVideo from './components/AvatarVideo'
import BirthdayLetter from './components/BirthdayLetter'
import PartyCelebration from './components/PartyCelebration'
import DuaSection from './components/DuaSection'
import BirthdayCake3D from './components/BirthdayCake3D'
import AudioController from './components/AudioController'
import Decor from './components/Decor'
import {music, play} from './audio'

export default function App() {
  const [open, setOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const start = () => { play(music); setOpen(true); window.scrollTo(0, 0) }
  return (
    <main>
      <Decor/>
      <AudioController/>
      {!open ? <Intro onOpen={start}/> : <>
        <BirthdayReveal/>
        <AvatarVideo muted={muted} setMuted={setMuted}/>
        <BirthdayLetter/>
        <PartyCelebration/>
        <DuaSection/>
        <BirthdayCake3D/>
      </>}
    </main>
  )
}
