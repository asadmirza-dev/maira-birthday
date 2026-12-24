import './video.css'
const petals = Array.from({length: 14}, (_, i) => i)
export default function Decor() {
  return <div aria-hidden="true">
    {petals.map(i => <span key={i} className="petal" style={{left: `${(i * 37) % 100}%`, animationDuration: `${11 + i % 6 * 2}s`, animationDelay: `-${i * 1.7}s`}}>
      {i % 3 ? <i className="block h-3 w-2 rounded-full rounded-tr-none bg-soft/60"/> : <i className="block h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_4px_#c9b0f0]"/>}
    </span>)}
    {[1, 2, 3, 4].map(n => <span key={n} className={`fl f${n}`} aria-hidden="true">{[0, 60, 120, 180, 240, 300].map(d => <i key={d} style={{transform: `rotate(${d}deg)`}}/>)}</span>)}
  </div>
}
