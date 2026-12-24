import {useEffect, useRef} from 'react'
import {Canvas, useFrame, useThree} from '@react-three/fiber'
import {OrbitControls, ContactShadows} from '@react-three/drei'
import gsap from 'gsap'

const CUT = 0.7 // slice angle in radians
const TIERS = [{r: 1.8, h: 0.8, y: 0.4, c: '#b497e0'}, {r: 1.2, h: 0.7, y: 1.15, c: '#f7f2ff'}]
const at = (r, a, y) => [Math.sin(a) * r, y, Math.cos(a) * r]
const inSlice = a => Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < CUT / 2
const candles = [...Array(26)].map((_, i) => i < 16 ? {r: 0.95, a: i / 16 * Math.PI * 2} : {r: 0.5, a: (i - 16) / 10 * Math.PI * 2 + 0.15})

function Candle({r, a}) {
  const flame = useRef()
  useFrame(({clock}) => { flame.current.scale.y = 1.7 + Math.sin(clock.elapsedTime * 9 + a * 7) * 0.3 })
  return <group position={at(r, a, 1.5)}>
    <mesh position-y={0.17}><cylinderGeometry args={[0.025, 0.025, 0.34, 8]}/><meshStandardMaterial color="#7b4bb7"/></mesh>
    <mesh ref={flame} position-y={0.42}><sphereGeometry args={[0.04, 8, 8]}/><meshBasicMaterial color="#ffb52e"/></mesh>
  </group>
}

function Flower({position}) {
  return <group position={position}>
    {[0, 1, 2, 3, 4].map(i => <mesh key={i} position={[Math.sin(i * 1.257) * 0.07, 0, Math.cos(i * 1.257) * 0.07]}><sphereGeometry args={[0.065, 8, 8]}/><meshStandardMaterial color="#7b4bb7"/></mesh>)}
    <mesh position-y={0.05}><sphereGeometry args={[0.045, 8, 8]}/><meshStandardMaterial color="#ffe3a0"/></mesh>
  </group>
}

// One wedge of the cake: the big remaining part, or the slice
function Piece({slice}) {
  const start = slice ? -CUT / 2 : CUT / 2
  const length = slice ? CUT : Math.PI * 2 - CUT
  return <>
    {TIERS.map(t => <group key={t.r}>
      <mesh position-y={t.y} castShadow><cylinderGeometry args={[t.r, t.r, t.h, 64, 1, false, start, length]}/><meshStandardMaterial color={t.c} roughness={0.5}/></mesh>
      {[-CUT / 2, CUT / 2].map(a => <group key={a} rotation-y={a}>
        <mesh position={[0, t.y, t.r / 2]} rotation-y={Math.PI / 2}><planeGeometry args={[t.r, t.h]}/><meshStandardMaterial color="#fbe6c4" side={2}/></mesh>
        <mesh position={[0, t.y, t.r / 2]} rotation-y={Math.PI / 2}><boxGeometry args={[t.r, 0.08, 0.006]}/><meshStandardMaterial color="#8d5bc4"/></mesh>
      </group>)}
      {[...Array(10)].map((_, i) => i * Math.PI / 5 + 0.1).filter(a => inSlice(a) === slice).map(a => <Flower key={a} position={at(t.r - 0.03, a, t.y + t.h / 2)}/>)}
    </group>)}
    {candles.filter(c => inSlice(c.a) === slice).map(c => <Candle key={c.a + '-' + c.r} {...c}/>)}
  </>
}

function Cake({cut, onCut}) {
  const all = useRef(), slice = useRef(), knife = useRef()
  const {camera} = useThree()
  useEffect(() => {
    if (!cut) {
      const back = gsap.to(slice.current.position, {x: 0, y: 0, z: 0, duration: 1})
      knife.current.visible = false
      return () => back.kill()
    }
    const k = knife.current
    k.visible = true
    k.position.set(0, 3.4, 1)
    const tl = gsap.timeline()
      .to(all.current.rotation, {y: 0, duration: 0.8})
      .to(camera.position, {x: 3.5, y: 4.2, z: 6, duration: 1}, 0)
      .to(k.position, {y: 0.5, duration: 0.7, ease: 'power2.in'})
      .to(k.position, {y: 3.4, duration: 0.5})
      .set(k, {visible: false})
      .to(slice.current.position, {z: 1.4, duration: 1.4, ease: 'power2.inOut'})
      .call(onCut)
    return () => tl.kill()
  }, [cut])
  useFrame(({clock}) => { if (!cut) all.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.35 })
  return <group ref={all}>
    <Piece slice={false}/>
    <group ref={slice}><Piece slice/></group>
    <group ref={knife} visible={false}>
      <mesh><boxGeometry args={[0.04, 0.35, 2]}/><meshStandardMaterial color="#ddd" metalness={0.8} roughness={0.2}/></mesh>
      <mesh position={[0, 0.1, 1.35]}><boxGeometry args={[0.12, 0.16, 0.7]}/><meshStandardMaterial color="#5B2E91"/></mesh>
    </group>
    <mesh position-y={-0.08}><cylinderGeometry args={[2.3, 2.3, 0.14, 64]}/><meshStandardMaterial color="#fff" metalness={0.3} roughness={0.25}/></mesh>
  </group>
}

export default function CakeScene(props) {
  return <Canvas shadows dpr={[1, 1.5]} camera={{position: [0, 4, 7], fov: window.innerWidth < 640 ? 56 : 40}}>
    <ambientLight intensity={1.1}/>
    <directionalLight position={[4, 7, 5]} intensity={1.6} castShadow/>
    <pointLight position={[0, 2.6, 0]} color="#ffb366" intensity={4}/>
    <group position-y={-0.6}>
      <Cake {...props}/>
      <ContactShadows position-y={-0.16} opacity={0.4} scale={9} blur={2.5}/>
    </group>
    <OrbitControls enableZoom={false} enablePan={false} enableDamping minPolarAngle={0.5} maxPolarAngle={1.4}/>
  </Canvas>
}
