import {motion} from 'framer-motion'
const duas = [
 'May Allah fill your heart with happiness, peace and contentment.',
 'May Allah protect you from every hardship and grant you good health.',
 'May Allah bless your life with success, barakah and countless blessings.',
 'May Allah grant you happiness in this world and the Hereafter.',
]
const pattern = {backgroundImage: 'repeating-linear-gradient(45deg,#5b2e9112 0 2px,transparent 2px 28px),repeating-linear-gradient(-45deg,#5b2e9112 0 2px,transparent 2px 28px),repeating-linear-gradient(0deg,#5b2e910d 0 1px,transparent 1px 40px),repeating-linear-gradient(90deg,#5b2e910d 0 1px,transparent 1px 40px)'}
export default function DuaSection() {
  return <section className="scene text-night" style={pattern}>
    <h2 className="title !text-deep">A Little Prayer for You</h2>
    {duas.map(d => <motion.p key={d} initial={{opacity: 0}} whileInView={{opacity: 1}} viewport={{once: true}} transition={{duration: 1.5}} className="max-w-xl border-b border-soft/30 pb-5 text-2xl">{d}</motion.p>)}
    <p className="font-script text-5xl text-deep">Ameen Ya Rabb-ul-Alameen.</p>
  </section>
}
