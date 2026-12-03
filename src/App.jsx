import { Canvas } from '@react-three/fiber'
import { Edges, OrbitControls } from '@react-three/drei'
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

function App() {
  return (
    <div id="center">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <ambientLight intensity={0.8} />
        <directionalLight color="white" position={[0, 0, 5]} />
        <Tableleg1 {...{ position: [3, 2.5, 3] }} />
        <Tableleg1 {...{ position: [-3, 2.5, 3] }} />
        <Tableleg1 {...{ position: [3, 2.5, -3] }} />
        <Tableleg1 {...{ position: [-3, 2.5, -3] }} />
        <Table />
        <Floor />
        <OrbitControls enableDamping enablePlan={false} minPolarAngle={0.2} maxPolarAngle={Math.PI/ 2 - 0.1} />
      </Canvas>
    </div>
  )
}

export default App
