import {motion} from 'framer-motion'
const lines = [
 'Dear Maira,',
 'Happy 26th birthday. Some people make a house feel like home just by being in it, and you are one of them.',
 'Thank you for every time you looked out for me, every piece of advice (even the ones I pretended not to hear), and every laugh we have shared. Having you as my elder sister is a blessing I do not say enough about.',
 'I hope this year is gentle with you and generous to you. May your dreams come closer, and may you never forget how much you are loved.',
]
export default function BirthdayLetter() {
  return <section className="scene">
    <motion.article initial={{opacity: 0, rotateX: 50}} whileInView={{opacity: 1, rotateX: 0}} viewport={{once: true}} transition={{duration: 1.2}} className="relative max-w-2xl space-y-5 rounded-lg border border-soft/40 bg-white/90 p-8 text-left shadow-2xl md:p-14">
      <h2 className="title text-center">A Few Words From Your Little Brother</h2>
      {lines.map(l => <p key={l} className="leading-relaxed">{l}</p>)}
      <p className="text-right font-script text-4xl text-deep">With love, your little brother</p>
      <span className="absolute -right-3 -top-5 text-5xl text-soft">✿</span>
    </motion.article>
  </section>
}
