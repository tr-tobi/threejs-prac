import { Canvas, useFrame } from '@react-three/fiber'
import { Edges, OrbitControls, useTexture } from '@react-three/drei'
import { useRef } from 'react'

import './App.css'

function Floor() {

  return (
    <mesh>
      <boxGeometry args={[10, 2, 10]} />
      <meshStandardMaterial color="lightblue" />
      <Edges color="#1f2937" />
    </mesh>
  )
}

function Tableleg1({ position = [3, 2.5, 3] }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.5, 3, 0.5]} />
      <meshStandardMaterial color="#895129" />
      <Edges color="#1f2937" />
    </mesh>
  )
}

function Table() {
  return (
    <mesh position={[0, 4, 0]}>
      <boxGeometry args={[7, 0.5, 7]} />
      <meshStandardMaterial color="#895129" />
      <Edges color="#1f2937" />
    </mesh>
  )
}

function Earth() {
  const axialTilt = (23.5 * Math.PI) / 180
  const colorMap = useTexture('src/assets/earthmap.jpg')
  const meshRef = useRef(null)

  useFrame((state, delta) => {
    meshRef.current.rotation.y += 0.2 * delta
  })

  return (
    <group rotation={[0, 0, -axialTilt]}> 
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial map={colorMap} />
        <Edges color="#1f2937" />
      </mesh>
    </group>
  )
}

function App() {
  return (
    <div id="center">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={1} />
        <directionalLight color="white" position={[0, 3, 5]} />
        {/*<Tableleg1 {...{ position: [3, 2.5, 3] }} />
        <Tableleg1 {...{ position: [-3, 2.5, 3] }} />
        <Tableleg1 {...{ position: [3, 2.5, -3] }} />
        <Tableleg1 {...{ position: [-3, 2.5, -3] }} />
        <Table />
        <Floor />*/}
        <Earth />
        <OrbitControls enableDamping enablePlan={false} minPolarAngle={0.2} maxPolarAngle={Math.PI/ 2 - 0.1} />
      </Canvas>
    </div>
  )
}

export default App
