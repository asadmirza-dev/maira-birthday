import {lazy, Suspense, useRef, useState} from 'react'
import {useInView} from 'framer-motion'
import {burst, fireworks} from '../effects'
import {music, party, play} from '../audio'
const CakeScene = lazy(() => import('./CakeScene'))
export default function BirthdayCake3D() {
  const ref = useRef()
  const near = useInView(ref, {once: true, margin: '400px'})
  const [cut, setCut] = useState(false)
  const done = () => { burst(); fireworks(); music.pause(); play(party); party.onended = () => play(music) }
  return <section ref={ref} className="scene">
    <h2 className="title" aria-live="polite">{cut ? 'Make a Wish, Maira!' : 'Your Birthday Cake'}</h2>
    <div className="h-[60vh] w-full max-w-3xl">
      {near && <Suspense fallback={<p>Baking your cake…</p>}><CakeScene cut={cut} onCut={done}/></Suspense>}
    </div>
    <button className="btn" onClick={() => setCut(!cut)}>{cut ? 'Put the slice back' : 'Cut Your Birthday Cake'}</button>
  </section>
}
