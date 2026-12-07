import { Canvas, useFrame } from '@react-three/fiber'
import { Edges, OrbitControls, useTexture, Stars, KeyboardControls, useKeyboardControls } from '@react-three/drei'
import { useRef } from 'react'
import { AdditiveBlending, BackSide } from 'three'
import { planetData, Planet } from './data'

import './App.css'

const Controls = {
  forward: 'forward',
  backward: 'backward',
  left: 'left',
  right: 'right',
}

const keyboardMap = [
  { name: Controls.forward, keys: ['ArrowUp', 'KeyW'] },
  { name: Controls.backward, keys: ['ArrowDown', 'KeyS'] },
  { name: Controls.left, keys: ['ArrowLeft', 'KeyA'] },
  { name: Controls.right, keys: ['ArrowRight', 'KeyD'] },
]

function MovingStars() {
    const starsRef = useRef(null);

    useFrame(({ clock }) => {
        const elapsedTime = clock.getElapsedTime();
        if (starsRef.current) {
            starsRef.current.rotation.x = elapsedTime * 0.01;
            starsRef.current.rotation.y = elapsedTime * 0.01;
        }
    });

    return <Stars radius={50} count={5000} factor={4} fade />;
}

function Sun() {
  const colorMap = useTexture('src/assets/sunmap.jpg');
  const meshRef = useRef(null)
  
  useFrame((state, delta) => {
    meshRef.current.rotation.y += 0.2 * delta
  })
  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[3, 48, 48]} />
      <meshBasicMaterial map={colorMap} />
      </mesh>
  )
} 

function Moon() {
  const colorMap = useTexture('src/assets/moonmap.png')
  const meshRef = useRef(null)

  useFrame((state, delta) => {
    meshRef.current.rotation.y += 0.2 * delta
  })

  return (
    <mesh ref={meshRef} position={[5, 0, 0]}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial map={colorMap}/>
    </mesh>
  )
}

function RocketShip() {
  const meshRef = useRef(null)
  const [, get] = useKeyboardControls()

  useFrame((state, delta) => {
    const { forward, backward, left, right } = get()
    const movement = 3 * delta
    if (forward) meshRef.current.position.y += movement
    if (backward) meshRef.current.position.y -= movement
    if (left) meshRef.current.position.x -= movement
    if (right) meshRef.current.position.x += movement
  })

  return (
    <mesh ref={meshRef} position={[0, -2, 0]}>
      <coneGeometry args={[0.5, 1.5, 32]} />
      <meshStandardMaterial color="#ff0000" />
    </mesh>
  )
}

function App() {
  return (
    <div id="center">
      <KeyboardControls map={keyboardMap}>
        <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
          <color attach="background" args={['#000000']} />
          <ambientLight intensity={1} />
          <directionalLight color="white" position={[0, 0, 5]} />
          <Sun />
          {planetData.map((planet) => (
            <Planet key={planet.name} planet={planet} />
          ))}
          <MovingStars />
          <OrbitControls enableDamping enablePan={false} minPolarAngle={0.2} maxPolarAngle={Math.PI/ 2 - 0.1} />
        </Canvas>
      </KeyboardControls>
    </div>
  )
}

export default App
