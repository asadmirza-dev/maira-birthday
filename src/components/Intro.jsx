import {useEffect, useRef} from 'react'
import gsap from 'gsap'
export default function Intro({onOpen}) {
  const ref = useRef()
  useEffect(() => {
    const ctx = gsap.context(() => gsap.from('.in', {opacity: 0, y: 24, stagger: 0.6, duration: 1.2}), ref)
    return () => ctx.revert()
  }, [])
  return <section ref={ref} className="scene">
    <p className="in text-2xl italic">A Special Day for Someone Special</p>
    <h1 className="in name">MAIRA KHAN</h1>
    <p className="in">Today is all about celebrating you.</p>
    <div className="in"><button className="btn" onClick={onOpen}>Open Your Surprise</button></div>
  </section>
}
