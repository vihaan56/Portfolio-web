// Angles are in degrees. Each shot starts on a legible face, arcs into a
// detail and hands the focus to the next chamber before crossing the gate.
export const spacing = 7
const shots = [
  //               yaw  pitch  sweep lift  radius  roll  lens  exit axis
  /* iris */      [ 14,   5,  -39,  16,   2.62, -21,   44,  0],
  /* processor */ [ -8,   7,   53,  36,   2.52,  12,   46, -1],
  /* archive */   [ 10,  -4,  -62,   9,   2.68,  -7,   43,  1],
  /* lattice */   [ -6,  -4,   65, -29,   2.38,  25,   51, -1],
  /* spindle */   [  4,   5,  -42,  42,   2.62, -10,   42,  1],
  /* waveform */  [ -9,   3,   58,  -9,   2.53,  16,   40, -1],
  /* monogram */  [ -9,  -3,   33,  14,   2.54,   0,   40,  0],
  /* signature */ [  0,   0,  -17,   6,   3.35,   0,   46,  0],
]
const rad = Math.PI/180
const mix = (a,b,t)=>a+(b-a)*t
function ease(t, start, end){
  const x=Math.max(0,Math.min(1,(t-start)/(end-start)))
  return x*x*(3-2*x)
}

export function sampleCamera(progress,mobile=false){
  const i=Math.min(shots.length-1,Math.floor(progress))
  const u=progress-i
  const [yaw,pitch,sweep,lift,close,roll,lens]=shots[i]
  const last=i===shots.length-1
  const next=shots[last?i:i+1]
  const entrance=i===0
  const start=entrance?(mobile?8.3:5.42):4.15
  const reach=last?1:entrance?.35:.45
  const orbit=ease(u,0,reach)
  const push=ease(u,0,reach)
  const pass=last?0:ease(u,reach,.94)
  const release=last?0:ease(u,reach,.98)
  const bank=Math.sin(Math.PI*pass)
  const travel=mobile?.82:1
  const swing=Math.sin(orbit*Math.PI)
  // The spindle rises along the timeline. The lattice dives underneath its nodes.
  const yawOffset=i===4?14*swing:i===3?-18*swing:0
  const pitchOffset=i===5?18*swing:i===2?-12*swing:0
  const az=mix(yaw+(sweep*orbit+yawOffset)*travel,next[0],release)*rad
  const el=mix(pitch+(lift*orbit+pitchOffset)*travel,next[1],release)*rad
  const radius=mix(mix(start,close+(mobile?.76:0),push),4.15,release)
  // Return to the bore before the lens crosses the rotating blades.
  const center=1-ease(pass,0,.34)*ease(1-pass,0,.37)
  const reachXY=Math.min(radius,2.38/Math.max(.001,Math.hypot(Math.sin(az)*Math.cos(el),Math.sin(el))))
  const x=reachXY*Math.sin(az)*Math.cos(el)*center
  const y=reachXY*Math.sin(el)*center
  const depth=radius*Math.cos(az)*Math.cos(el)
  // Blend axial depth separately so pulling out of an orbit never drives
  // the camera backwards. Keep a positive focus distance throughout.
  const closeDepth=(close+(mobile?.76:0))*Math.cos((yaw+sweep*travel)*rad)*Math.cos((pitch+lift*travel)*rad)
  const z=-spacing*i+(last || u<=reach ? depth : mix(closeDepth,4.15*Math.cos(next[0]*rad)*Math.cos(next[1]*rad)-spacing,pass))
  const focus=(depth-z)/spacing
  // Arc over the lettering, then roll through the opening between the Bs.
  const splitRoll=i===6 ? Math.sin(pass*Math.PI)*32 - Math.sin(orbit*Math.PI)*9 : 0
  const framing=1-ease(u,entrance?.14:.36,.61)*(1-ease(u,.67,.97))
  return {
    x,y,z,focus,
    roll:rad*travel*(mix((entrance?-5:0)*(1-orbit)+roll*orbit,0,release)+splitRoll),
    fov:mix(mix(49,lens,push),49,release)+bank*(i===3?12:7),
    offset:last?1:framing,
  }
}

export function subjectOffset(progress,index){
  // Slide the subject past the lens at full size instead of shrinking it away.
  const u=progress-index
  return shots[index][7]*3.65*ease(u,.44,.645)
}
