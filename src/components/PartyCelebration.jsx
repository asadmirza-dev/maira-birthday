import {useState} from 'react'
import {motion} from 'framer-motion'
import {Sparkles} from 'lucide-react'
import {burst, fireworks} from '../effects'
import {music, party, play} from '../audio'
export default function PartyCelebration() {
  const [round, setRound] = useState(0)
  const celebrate = () => {
    setRound(round + 1); burst(); fireworks()
    music.pause(); play(party); party.onended = () => play(music)
  }
  return <section className="scene overflow-hidden">
    {round > 0 && Array.from({length: 9}, (_, i) => <motion.div key={`${round}-${i}`} aria-hidden="true" initial={{y: '60vh'}} animate={{y: '-110vh'}} transition={{duration: 5 + i % 4, delay: i * 0.2, ease: 'linear'}} className="pointer-events-none absolute bottom-0" style={{left: `${5 + i * 10}%`}}>
      <div className={`h-16 w-12 rounded-full shadow-inner ${['bg-soft','bg-deep','bg-purple-300'][i % 3]}`}/><div className="mx-auto h-16 w-px bg-deep/40"/>
    </motion.div>)}
    <Sparkles size={48} className="animate-pulse text-deep"/>
    <h2 className="title">Time to Party</h2>
    <p>Turn up the volume. This one is all for you.</p>
    <button className="btn" onClick={celebrate}>Let's Celebrate!</button>
  </section>
}
