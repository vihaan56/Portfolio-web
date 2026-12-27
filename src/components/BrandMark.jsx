import { useMemo } from 'react'
import * as THREE from 'three'

// The two halves share one bevelled die. Their travel is tied to the camera path.
function makeLetter(){
  const shape = new THREE.Shape()
  shape.moveTo(-.49,-.7)
  shape.lineTo(-.49,.7)
  shape.lineTo(.04,.7)
  shape.bezierCurveTo(.54,.7,.59,.19,.31,.045)
  shape.bezierCurveTo(.67,-.12,.53,-.7,.06,-.7)
  shape.closePath()
  for(const y of [-.33,.32]){
    const hole = new THREE.Path()
    hole.moveTo(-.19,y-.15)
    hole.lineTo(.02,y-.15)
    hole.bezierCurveTo(.25,y-.15,.25,y+.15,.02,y+.15)
    hole.lineTo(-.19,y+.15)
    hole.closePath()
    shape.holes.push(hole)
  }
  return new THREE.ExtrudeGeometry(shape,{depth:.26,curveSegments:20,bevelSegments:4,
    bevelSize:.028,bevelThickness:.028}).translate(0,0,-.13)
}

export default function BrandMark(){
  const letter=useMemo(makeLetter,[])
  return <group name="monogram">
    {[-1,1].map(side=><group key={side} position-x={side*.57} scale-x={-side}>
      <mesh geometry={letter}>
        <meshStandardMaterial color={side<0?'#fff2db':'#ff8238'} metalness={.68} roughness={.23}
          emissive={side<0?'#362a1a':'#662103'}/>
      </mesh>
      <mesh geometry={letter} position-z={-.19} scale-z={.13}>
        <meshBasicMaterial color="#ffac57"/>
      </mesh>
      <mesh geometry={letter} position-z={-.31} scale-z={.54}>
        <meshStandardMaterial color="#895335" metalness={.75} roughness={.26}/>
      </mesh>
    </group>)}
  </group>
}

export function BrandPortal(){
  return <group>
    {[0,1,2,3].map(i=><group key={i} rotation-z={i*.44} position-z={-i*.88}>
      <mesh><torusGeometry args={[2.22,.072,8,6]}/><meshStandardMaterial color="#b38255" metalness={.75} roughness={.24}/></mesh>
      <mesh><torusGeometry args={[2.10,.012,6,6]}/><meshBasicMaterial color={i%2?'#fff3c4':'#ff7325'}/></mesh>
    </group>)}
  </group>
}
