import BrandMark, { BrandPortal } from './BrandMark'
import { Studio, AdaptiveResolution } from './Studio'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { sampleCamera, subjectOffset, spacing } from './cameraPath'
import Instruments from './Instruments'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe'

function supportsWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const tau = Math.PI * 2
// Sweep a chamfered cross section around the spindle. The gaps expose the inner rail.
function rail(radius, width, depth, count, gap, z = 0) {
  const parts = []
  const bevel = Math.min(width, depth) * .18
  for (let i = 0; i < count; i++) {
    const a = i * tau / count
    const span = tau / count - gap
    const shape = new THREE.Shape()
    shape.absarc(0, 0, radius, a, a + span, false)
    shape.absarc(0, 0, radius - width, a + span, a, true)
    shape.closePath()
    parts.push(new THREE.ExtrudeGeometry(shape, {
      depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2,
      curveSegments: Math.max(2, Math.ceil(100 / count))
    }).translate(0, 0, z - depth / 2))
  }
  const result = mergeGeometries(parts)
  parts.forEach(part => part.dispose())
  return result
}

// Model-space coordinates keep the machining lines attached to the moving metal.
// The highlights and copper bounce depend on the camera angle and axial depth.
const vertexShader = `
varying vec3 N, V, P;
void main(){
  vec4 view = modelViewMatrix * vec4(position,1.);
  V = -view.xyz;
  N = normalMatrix * normal;
  P = position;
  gl_Position = projectionMatrix * view;
}`
const fragmentShader = `
varying vec3 N,V,P;
uniform float finish;
void main(){
  float depth=max(0.,V.z-3.);
  float transmission=exp(-.013*depth*depth);
  vec3 amber=vec3(1.,.225,.036);
  vec3 alloy;
  if(finish<0.){
    alloy=vec3(1.75,.254,.031)*(-finish);
  }else{
    vec3 n=normalize(N), v=normalize(V);
    vec3 r=reflect(-v,n);
    float radius=length(P.xy);
    float grazing=pow(1.-clamp(dot(v,n),0.,1.),4.);
    // Attenuate brushed grooves below the pixel footprint to avoid shimmer.
    float brush=1.+.05*sin(radius*405.)*(1.-smoothstep(.002,.009,fwidth(radius)));
    float key=max(0.,dot(n,normalize(vec3(-.48,.83,.35))));
    float strip=dot(r,normalize(vec3(-.37,.88,.28)))+.105*P.x;
    float reflection=1.75*exp(-abs(strip-.37)*26.)+.48*exp(-abs(strip+.56)*12.);
    float bounce=exp(-abs(r.x+.32*r.y+.28)*15.);
    float seam=min(abs(radius-1.23),abs(radius-2.44));
    float spill=exp(-7.*seam);
    float shadow=.48+.52*smoothstep(.0,.23,min(abs(radius-1.48),abs(radius-2.52)));
    vec3 chrome=vec3(.68,.8,.94)*(.01+.16*key+reflection+.31*grazing);
    alloy=chrome*finish*brush*shadow+amber*(.68*bounce+.89*spill)*(.22+key+grazing);
    alloy*=.7+.3*smoothstep(-.8,.8,normalize(P.xy).y);
  }
  gl_FragColor=vec4(mix(vec3(.003,.004,.006),alloy,transmission),1.);
  #include <colorspace_fragment>
}`

// Batch the blades into one draw call per bank.
function bank(count, radius, length, width, depth, pitch, sweep=0) {
  const blades = []
  const base = width>.08 && count<=84
    ? new RoundedBoxGeometry(length,width,depth,1,.014)
    : new THREE.BoxGeometry(length,width,depth).toNonIndexed()
  for(let i=0;i<count;i++){
    const g = base.clone()
    g.rotateX(pitch).rotateZ(sweep).translate(radius,0,0).rotateZ(tau*i/count)
    blades.push(g)
  }
  base.dispose()
  const result = mergeGeometries(blades)
  blades.forEach(g=>g.dispose())
  return result
}

function Metal({ geometry, finish, z=0 }) {
  return <mesh geometry={geometry} position-z={z}>
    <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader}
      uniforms={{finish:{value:finish}}}/>
  </mesh>
}


// The shell, turbine, heat sink, drive train, wiring loom and terminal share an axis.
const chambers = [
  [84,.69,.23,1.02], [30,.34,-.32,.62], [12,.12,.02,1.18],
  [96,-.55,.31,.54], [24,.81,-.18,.92], [48,-.38,.11,.69], [0,0,0,0], [72,.5,.32,1.2]
]

function makeMachine() {
  return {
    casing:rail(4.4,1.42,.54,16,.013),
    trim:rail(3.04,.086,.15,12,.022),
    rim:rail(2.84,.36,.24,12,.03),
    marks:bank(180,2.68,.19,.023,.016,0),
    lamps:rail(2.44,.035,.045,12,.068),
    spokes:bank(16,3.64,1.18,.055,.06,0),
    lip:rail(1.46,.22,.28,9,.032),
    filament:rail(1.24,.039,.06,3,.018),
    tube:new THREE.CylinderGeometry(3.18,3.18,spacing,72,1,true).rotateX(Math.PI/2),
    struts:bank(40,3.08,.29,.16,spacing,0),
    guides:bank(8,2.91,.032,.045,spacing-.36,0),
    iris:bank(32,1.01,1.47,.22,.05,.58,.24),
    square:bank(4,1.24,2.65,.16,.34,0,Math.PI/2),
    tracks:bank(4,1.14,2.32,.027,.04,0,Math.PI/2),
    bundle:bank(12,1.8,.065,.09,3.4,.36),
    relay:bank(12,1.64,.89,.51,.86,0),
    fans:chambers.map(([count,pitch,sweep],i)=>[0,5,7].includes(i)?bank(count,1.94,1.43,10.7/count,.08,pitch,sweep):null),
  }
}

function Signature(){
  const logo=useMemo(()=>{
    const parts = [[-1.14,.5,-.68,-.5],[-.68,-.5,-.22,.5],
      [1.14,.5,.38,.5],[.38,.5,-.08,-.5],[-.08,-.5,.72,-.5]]
    return mergeGeometries(parts.map(([x,y,a,b])=>
      new THREE.BoxGeometry(Math.hypot(a-x,b-y)+.06,.135,.18).toNonIndexed()
        .rotateZ(Math.atan2(b-y,a-x)).translate((a+x)/2,(b+y)/2,0)))
  },[])
  return <Metal geometry={logo} finish={-2.8} z={.1}/>
}

// A narrow, depth-tested halo around the emitting rails, without a fullscreen bloom pass.
function Halo({radius,z}){
  return <mesh position-z={z}>
    <ringGeometry args={[radius-.26,radius+.26,96]}/>
    <shaderMaterial transparent depthWrite={false} blending={THREE.AdditiveBlending}
      uniforms={{radius:{value:radius}}} vertexShader={vertexShader} fragmentShader={`
        varying vec3 P,V;
        uniform float radius;
        void main(){
          float d=abs(length(P.xy)-radius);
          float intensity=(exp(-d*16.)+.6*exp(-d*55.))*exp(-.018*V.z*V.z);
          gl_FragColor=vec4(1.,.31,.045,intensity*.64);
        }`}/>
  </mesh>
}

function Chamber({machine:m,index:i,selection,reduced}) {
  return <group position-z={-spacing*i}>
    <group name="fan">
      {i===0 && <>
        <Metal geometry={m.casing} finish={.23}/>
        <Metal geometry={m.spokes} finish={.9} z={.33}/>
        <Metal geometry={m.trim} finish={1.1} z={.31}/>
        <Metal geometry={m.rim} finish={.33} z={.12}/>
        <Metal geometry={m.marks} finish={1.3} z={.3}/>
        <Metal geometry={m.lamps} finish={-1.8} z={.2}/>
        <Metal geometry={m.fans[0]} finish={1.02}/>
        <Metal geometry={m.lip} finish={.75} z={.17}/>
        <Metal geometry={m.filament} finish={-2.7} z={.29}/>
        <Halo radius={1.22} z={.36}/>
        <Halo radius={2.42} z={.25}/>
      </>}
      {i===1 && <group scale={1.48}><Metal geometry={m.relay} finish={1.4}/><Metal geometry={m.lamps} finish={-2}/></group>}
      {i===2 && [0,1,2,3].map(j=><group key={j} scale={1.64} position-z={-j*1.24} rotation-z={j*.17}>
        <Metal geometry={m.square} finish={.86}/><Metal geometry={m.tracks} finish={-1.8} z={.19}/>
      </group>)}
      {i===3 && <mesh><icosahedronGeometry args={[2.76,2]}/><meshBasicMaterial wireframe color="#53ccff" transparent opacity={.24}/></mesh>}
      {i===4 && [0,1,2,3,4].map(j=><group key={j} position-z={-j*.88} rotation-z={j*.49}>
        <Metal geometry={m.rim} finish={1.2}/><Metal geometry={m.lamps} finish={-2} z={.17}/>
        <Metal geometry={m.marks} finish={1.6} z={.22}/>
      </group>)}
      {i===5 && <group scale={1.36}><Metal geometry={m.bundle} finish={-1.8}/><Metal geometry={m.fans[i]} finish={.9}/></group>}
      {i===6 && <BrandPortal/>}
      {i===7 && <><Metal geometry={m.fans[7]} finish={.8}/><Metal geometry={m.filament} finish={-1.6}/><Halo radius={1.22} z={.1}/></>}
    </group>
    {i>0 && <group name="display">
      {i===6?<BrandMark/>:i===7?<Signature/>:<Instruments index={i} selection={selection} reduced={reduced}/>}
    </group>}
    {i===0 && <group name="iris"><Metal geometry={m.iris} finish={.55} z={-.23}/></group>}
    <Metal geometry={m.struts} finish={.34} z={-spacing/2}/>
    <Metal geometry={m.guides} finish={-1.25} z={-spacing/2}/>
    <mesh geometry={m.tube} position-z={-spacing/2}>
      <meshBasicMaterial side={THREE.BackSide} color="#16191a"/>
    </mesh>
  </group>
}

function Machine({expanded,reduced,selection}) {
  const machine = useMemo(makeMachine,[])
  const rig = useRef()
  const {width,height} = useThree(s=>s.size)
  const invalidate = useThree(s=>s.invalidate)
  const mobile = width<=760
  const target = useRef({p:0,x:0,y:0})
  const current = useRef({p:0,x:0,y:0,t:0,open:0,velocity:0,ready:false})
  useEffect(()=>{
    const sections = [...document.querySelectorAll('main > section')]
    let stops = []
    const scroll = () => {
      const y = window.scrollY
      let p = 0
      for(let i=1;i<stops.length;i++){
        p += THREE.MathUtils.clamp((y-stops[i-1])/Math.max(1,stops[i]-stops[i-1]),0,1)
      }
      // Leave room for a final push into the monogram before the footer.
      if(!reduced && y>stops.at(-1)){
        p+=THREE.MathUtils.clamp((y-stops.at(-1))/(height*.46),0,1)
      }
      target.current.p = p
      if(reduced) invalidate()
    }
    const measure = () => {
      stops = sections.map(section=>Math.max(0,section.offsetTop-86))
      scroll()
    }
    const point = e=>{
      if(e.pointerType!=='mouse') return
      target.current.x = e.clientX/innerWidth-.5
      target.current.y = e.clientY/innerHeight-.5
    }
    measure()
    if(!current.current.ready){
      current.current.p = target.current.p
      current.current.ready = true
    }
    const observer = new ResizeObserver(measure)
    sections.forEach(section=>observer.observe(section))
    window.addEventListener('scroll',scroll,{passive:true})
    window.addEventListener('pointermove',point)
    return ()=>{
      observer.disconnect()
      window.removeEventListener('scroll',scroll)
      window.removeEventListener('pointermove',point)
    }
  },[width,height,reduced,invalidate])

  useFrame(({camera},delta)=>{
    const s=current.current
    const dt=Math.min(.05,delta)
    // Exact critically damped motion, independent of monitor refresh rate.
    const goal=target.current
    const rate=mobile?21:24
    const error=s.p-goal.p
    const impulse=s.velocity+rate*error
    const decay=Math.exp(-rate*dt)
    s.p=reduced?Math.round(goal.p):goal.p+(error+impulse*dt)*decay
    s.velocity=reduced?0:(s.velocity-rate*impulse*dt)*decay
    if(Math.abs(s.p-goal.p)<.00001 && Math.abs(s.velocity)<.0001){
      s.p=goal.p
      s.velocity=0
    }
    s.x=reduced?0:THREE.MathUtils.damp(s.x,goal.x,5,dt)
    s.y=reduced?0:THREE.MathUtils.damp(s.y,goal.y,5,dt)
    if(!reduced) s.t+=dt
    s.open=reduced?Number(expanded):THREE.MathUtils.damp(s.open,Number(expanded),6,dt)
    const p=s.p
    const shot=sampleCamera(p,mobile)
    const z=shot.z
    if(s.lensProgress!==p || s.width!==width || s.height!==height){
      s.lensProgress=p
      s.width=width
      s.height=height
      camera.fov=shot.fov
      camera.setViewOffset(width,height,
        mobile?0:-width*.237*shot.offset,
        mobile?-height*.198*shot.offset:0,width,height)
    }
    camera.position.set(shot.x+s.x*.24,shot.y+s.y*.22,z)
    camera.lookAt(0,0,-spacing*shot.focus)
    camera.rotateZ(shot.roll)
    const open=Math.max(s.open,THREE.MathUtils.smoothstep(p,.015,.31))
    rig.current.children.forEach((gate,i)=>{
      const distance=z+spacing*i
      gate.visible=distance> -4.1 && distance<22
      if(!gate.visible) return
      const fan=gate.getObjectByName('fan')
      fan.rotation.z=(i%2?-1:1)*(s.t*.067+p*.78)+i*.37
      fan.position.z=.06*Math.sin(s.t*.64+i)
      if(i>0){
        const display=gate.getObjectByName('display')
        const shift=subjectOffset(p,i)
        display.visible=p>i-1.5 && (i===7 || p<i+.68)
        display.scale.setScalar(THREE.MathUtils.smoothstep(p,i-1.5,i-1.03)*(i===4?.75:1)*(mobile?Math.min(.52,width/height*1.06):Math.min(.94,width/height*.54)))
        display.position.x=shift
        display.rotation.y=shift*.25
        if(i===6 && display.visible){
          const split=THREE.MathUtils.smootherstep(p,6.31,6.63)
          const reveal=1-THREE.MathUtils.smootherstep(p,5.67,5.99)
          const mark=display.getObjectByName('monogram')
          mark.children.forEach((letter,j)=>{
            const side=j===0?-1:1
            letter.position.x=side*(.57+split*4+reveal*1.6)
            letter.rotation.y=side*(split*1.35-reveal*1.56)
            letter.position.y=side*reveal*.65
          })
          mark.rotation.y=reduced?0:Math.sin(s.t*.7)*.12
          fan.rotation.z=.16*s.t+split*1.9-reveal*1.9
        }
      }
      if(i===0){
        const iris=gate.getObjectByName('iris')
        iris.scale.set(1+open*3.7,1+open*3.7,1)
        iris.rotation.z=-s.t*.09-open*.78
        iris.visible=open<.97
      }
    })
  })
  return <>
    <Studio/>
    <AdaptiveResolution reduced={reduced}/>
    <group ref={rig}>
    {chambers.map((_,i)=><Chamber reduced={reduced} selection={selection} key={i} machine={machine} index={i}/>)}
  </group></>
}

export default function Scene({expanded,selection}) {
  const reduced = useReducedMotionSafe()
  const supported = useMemo(supportsWebGL,[])
  const [hidden,setHidden]=useState(document.hidden)
  useEffect(()=>{
    const update=()=>setHidden(document.hidden)
    document.addEventListener('visibilitychange',update)
    return ()=>document.removeEventListener('visibilitychange',update)
  },[])
  const [lost,setLost] = useState(false)
  const fallback = <div className={'core-backup'+(expanded?' expanded':'')} aria-hidden="true"><i/><i/><i/></div>
  if (!supported || lost) return fallback
  return <SceneErrorBoundary fallback={fallback}>
    <div className="universe-canvas" aria-hidden="true">
      <Canvas camera={{position:[0,0,5],near:.04,far:24}} dpr={[1,1.5]}
        frameloop={hidden?'never':reduced?'demand':'always'} gl={{antialias:true,alpha:true}}
        onCreated={({gl})=>gl.domElement.addEventListener('webglcontextlost',()=>setLost(true),{once:true})}>
        <Machine selection={selection} expanded={expanded} reduced={reduced}/>
      </Canvas>
    </div>
  </SceneErrorBoundary>
}
