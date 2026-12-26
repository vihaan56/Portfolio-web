import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Small local HDR panorama. Three prefilters it once for rough metal surfaces.
function studioMap() {
  const w = 256, h = 128
  const pixels = new Uint16Array(w*h*4)
  const half = THREE.DataUtils.toHalfFloat
  const panel = (x,y) => Math.exp(-(x*x*x*x+y*y*y*y))
  for(let j=0;j<h;j++){
    for(let i=0;i<w;i++){
      const u=i/w, v=j/h
      const skylight=panel((u-.58)/.29,(v-.79)/.055)*4
      const key=panel((u-.86)/.036,(v-.55)/.24)*10
      const rim=panel((u-.21)/.025,(v-.53)/.28)*7
      const bounce=panel((u-.58)/.16,(v-.32)/.022)*3
      const offset=(j*w+i)*4
      pixels[offset]=half(.036+skylight*.68+key+rim+bounce)
      pixels[offset+1]=half(.042+skylight*.84+key*.94+rim*.33+bounce*.27)
      pixels[offset+2]=half(.055+skylight+key*.89+rim*.09+bounce*.04)
      pixels[offset+3]=half(1)
    }
  }
  const map=new THREE.DataTexture(pixels,w,h,THREE.RGBAFormat,THREE.HalfFloatType)
  map.mapping=THREE.EquirectangularReflectionMapping
  map.magFilter=map.minFilter=THREE.LinearFilter
  map.needsUpdate=true
  return map
}

export function Studio(){
  const map=useMemo(studioMap,[])
  const gl=useThree(s=>s.gl)
  const scene=useThree(s=>s.scene)
  const camera=useThree(s=>s.camera)
  useEffect(()=>()=>map.dispose(),[map])
  useEffect(()=>{
    // Prepare the off-screen chapters after the first paint, before their reveal.
    const prepare=()=>{
      if(!gl.getContext().isContextLost()){
        gl.compileAsync(scene,camera).catch(()=>{/* Compile on demand if unavailable. */})
      }
    }
    if(window.requestIdleCallback){
      const id=window.requestIdleCallback(prepare,{timeout:1500})
      return ()=>window.cancelIdleCallback(id)
    }
    const id=window.setTimeout(prepare,500)
    return ()=>window.clearTimeout(id)
  },[gl,scene,camera])
  return <>
    <primitive object={map} attach="environment"/>
    <hemisphereLight args={['#d9ecff','#63321c',.56]}/>
    <directionalLight position={[-3,6,4]} color="#fff2e2" intensity={2.1}/>
    <directionalLight position={[4,1,-3]} color="#ff9252" intensity={3.3}/>
    <fogExp2 attach="fog" args={['#0a0c10',.065]}/>
  </>
}

// Use sustained frame times so a single shader compilation never changes resolution.
export function AdaptiveResolution({reduced}){
  const {width,height}=useThree(s=>s.size)
  const setDpr=useThree(s=>s.setDpr)
  const sample=useRef({frames:0,total:0,fast:0,ratio:1})
  useEffect(()=>{
    const ceiling=width<=760?1.4:1.5
    const cap=Math.max(.85,Math.min(devicePixelRatio,ceiling,Math.sqrt(2400000/(width*height))))
    sample.current={frames:0,total:0,fast:0,ratio:cap,cap}
    setDpr(cap)
  },[width,height,setDpr])
  useFrame((_,dt)=>{
    if(reduced || dt>.1 || document.hidden) return
    const s=sample.current
    s.frames++
    s.total+=dt
    if(s.total<1.25) return
    const avg=s.total/s.frames
    s.fast=avg<.018?s.fast+1:0
    let next=s.ratio
    if(avg>.022) next=Math.max(.85,s.ratio-.2)
    else if(s.fast>=4) next=Math.min(s.cap,s.ratio+.1)
    if(next!==s.ratio){
      s.ratio=next
      s.fast=0
      setDpr(next)
    }
    s.frames=s.total=0
  })
  return null
}
