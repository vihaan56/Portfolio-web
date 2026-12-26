import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PROJECTS, TECH_CATEGORIES, JOURNEY_ITEMS, PROFILE } from '../data/portfolio'

// Engrave portfolio data directly onto the surfaces in the WebGL scene.
function Inscription({title,subtitle, width=1.75, ...props}) {
  const texture = useMemo(()=>{
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=384
    const ctx=canvas.getContext('2d')
    ctx.textAlign='center'
    ctx.fillStyle='#ff9651'
    ctx.font='bold 48px monospace'
    ctx.fillText(subtitle,512,88,944)
    ctx.fillStyle='#fff4dc'
    ctx.font='bold 170px sans-serif'
    ctx.fillText(title,512,272,960)
    ctx.fillStyle='#ffa255'
    for(let i=0;i<80;i++) ctx.fillRect(35+i*12,340,3,i%5?10:25)
    const map=new THREE.CanvasTexture(canvas)
    map.colorSpace=THREE.SRGBColorSpace
    return map
  },[title,subtitle])
  useEffect(()=>()=>texture.dispose(),[texture])
  return <mesh {...props}>
    <planeGeometry args={[width,width*.375]}/>
    <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false}/>
  </mesh>
}

function Slab({size,lit=false,...props}){
  const [w,h,d]=size
  const shape=useMemo(()=>lit?new THREE.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,2,.038),[w,h,d,lit])
  return <mesh {...props} geometry={shape}>
    {lit?<meshBasicMaterial color="#ff893f"/>:<meshStandardMaterial color="#656e77" metalness={.83} roughness={.25}/>}
  </mesh>
}

function Processor(){
  return <group rotation={[.38,-.48,.04]}>
    {Array.from({length:9},(_,i)=><group key={i} position-y={(i-4)*.215}>
      <Slab size={[1.68,.108,1.68]}/>
      <Slab size={[1.58,.023,1.58]} position-y={.065} lit/>
    </group>)}
    <Slab size={[1.53,.04,1.53]} position-y={.957}/>
    <Inscription position={[0,.98,0]} rotation-x={-Math.PI/2} title="VC" subtitle="COMPUTE" width={1.4}/>
    <Inscription position={[0,.05,.86]} title={PROFILE.education.graduationYear} subtitle="NIET   /   AI + ML" width={1.48}/>
  </group>
}

function Archive(){
  return <group rotation-x={.12}>
    {PROJECTS.map((project,i)=><group rotation-y={i*Math.PI/2} key={project.id}>
      <Slab size={[1.66,1.77,.14]} position-z={.8}/>
      <Slab size={[1.5,1.56,.06]} position-z={.9}/>
      <Inscription title={project.number} subtitle={project.category} position={[0,.12,.94]} width={1.44}/>
      <Inscription title={project.title} subtitle="PROJECT" position={[0,-.5,.94]} width={1.33}/>
      <Slab size={[1.62,.026,.032]} position={[0,.82,.89]} lit/>
    </group>)}
  </group>
}

function Lattice({skill}){
  const items=TECH_CATEGORIES[skill].items
  return <>
    <mesh><icosahedronGeometry args={[1.33,1]}/><meshBasicMaterial wireframe color="#78dbed" transparent opacity={.48}/></mesh>
    <mesh><octahedronGeometry args={[.53]}/><meshStandardMaterial flatShading color="#5ab4d7" metalness={.75} roughness={.18}/></mesh>
    {items.map((item,i)=>{
      const a=Math.PI*2*i/items.length
      return <group key={item.name} position={[.91*Math.sin(a),.91*Math.cos(a),.48]}>
        <mesh><octahedronGeometry args={[.1]}/><meshBasicMaterial color="#c8ffff"/></mesh>
        <Inscription title={item.name} subtitle="" width={.84} position={[0,-.19,.08]}/>
      </group>
    })}
  </>
}

function Spindle(){
  return <group rotation-y={-.32}>
    <Slab size={[.055,6,.055]} position={[0,-2.13,-.15]} lit/>
    {JOURNEY_ITEMS.map((item,i)=><group key={item.id} position-y={-i*2.13}>
      <mesh rotation-x={Math.PI/2}><cylinderGeometry args={[.98,.98,.1,64]}/><meshStandardMaterial color="#48484a" metalness={.78} roughness={.33}/></mesh>
      <mesh><torusGeometry args={[.98,.016,8,64]}/><meshBasicMaterial color="#ff9c49"/></mesh>
      <Inscription title={item.organization.split(',')[0]} subtitle={item.kind} position-z={.12} width={1.6}/>
    </group>)}
  </group>
}

function Waveform({reduced}){
  const bars=useRef()
  const transform=useMemo(()=>new THREE.Matrix4(),[])
  useFrame(({clock})=>{
    if(!bars.current.parent.parent.visible) return
    const t=reduced?0:clock.elapsedTime
    for(let i=0;i<48;i++){
      const h=.12+Math.abs(Math.sin(i*.24+t*1.5)*Math.cos(i*.08-t))*.94
      transform.makeScale(1,h,1).setPosition((i-23.5)*.059,0,.31*Math.sin(i*.14))
      bars.current.setMatrixAt(i,transform)
    }
    bars.current.instanceMatrix.needsUpdate=true
  })
  return <>
    <instancedMesh args={[null,null,48]} ref={bars} rotation-y={-.32} frustumCulled={false}>
      <boxGeometry args={[.032,1,.06]}/>
      <meshBasicMaterial color="#ff893f"/>
    </instancedMesh>
    <Inscription title={PROFILE.leetcodeSolved} subtitle="LEETCODE" position-y={.82}/>
    <Inscription title={'@'+PROFILE.githubUsername} subtitle="GITHUB" position-y={-.82}/>
  </>
}

export default function Instruments({index,selection,reduced}){
  const ref=useRef()
  const drive=useRef(0)
  useFrame(({clock},dt)=>{
    const obj=ref.current
    if(!obj.parent.visible) return
    const t=reduced?0:clock.elapsedTime
    const value=index===2?selection.project:index===3?selection.skill:index===4?selection.step:0
    drive.current=reduced?value:THREE.MathUtils.damp(drive.current,value,6,dt)
    const turn=drive.current
    obj.rotation.y=index===2?-turn*Math.PI/2+.12*Math.sin(t*.44):index===3?(turn-value)*Math.PI*2:.15*Math.sin(t*.53)
    obj.position.y=index===4?turn*2.13:.046*Math.sin(t*.9)
  })
  return <group ref={ref}>
    {index===1 && <Processor/>}
    {index===2 && <Archive/>}
    {index===3 && <Lattice skill={selection.skill}/>}
    {index===4 && <Spindle/>}
    {index===5 && <Waveform reduced={reduced}/>}
  </group>
}
