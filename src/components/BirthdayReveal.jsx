import {useEffect} from 'react'
import {motion} from 'framer-motion'
import {burst} from '../effects'
export default function BirthdayReveal() {
  useEffect(() => { burst() }, [])
  return <section className="scene">
    <motion.div initial={{scale: 0.7, opacity: 0}} animate={{scale: 1, opacity: 1}} transition={{duration: 1.4, ease: 'easeOut'}}>
      <h2 className="title tracking-wide">HAPPY 26TH BIRTHDAY</h2>
      <p className="name mt-4">MAIRA KHAN</p>
    </motion.div>
    <p className="italic">Scroll down, your surprise is waiting.</p>
  </section>
}
