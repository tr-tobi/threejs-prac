import { useTexture, Line } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import mercuryMap from './assets/mercurymap.jpg'
import venusMap from './assets/venusmap.jpg'
import earthMap from './assets/earthmap.jpg'
import marsMap from './assets/marsmap.png'
import jupiterMap from './assets/jupitermap.png'
import saturnMap from './assets/saturnmap.png'
import uranusMap from './assets/uranusmap.jpg'
import neptuneMap from './assets/neptunemap.jpg'

export const planetData = [
  {
    name: 'Mercury',
    position: [-5, 0, 0],
    size: 0.38,
    texture: mercuryMap,
    orbitSpeed: 0.05,
    rotationSpeed: 0.2,
  },
  {
    name: 'Venus',
    position: [-7 / Math.sqrt(2), 0, 7 / Math.sqrt(2)],
    size: 0.95,
    texture: venusMap,
    orbitSpeed: 0.03,
    rotationSpeed: 0.2,
  },
  {
    name: 'Earth',
    position: [0, 0, 10],
    size: 0.38,
    texture: earthMap,
    axialTilt: (23.5 * Math.PI) / 180,
    orbitSpeed: 0.01,
    rotationSpeed: 0.2,
  },
  {
    name: 'Mars',
    position: [12 / Math.sqrt(2), 0, 12 / Math.sqrt(2)],
    size: 0.20,
    texture: marsMap,
    orbitSpeed: 0.008,
    rotationSpeed: 0.2,
  },
  {
    name: 'Jupiter',
    position: [15, 0, 0],
    size: 1.2,
    texture: jupiterMap,
    orbitSpeed: 0.005,
    rotationSpeed: 0.2,
  },
  {
    name: 'Saturn',
    position: [18 / Math.sqrt(2), 0, -18 / Math.sqrt(2)],
    size: 1.0,
    texture: saturnMap,
    orbitSpeed: 0.003,
    rotationSpeed: 0.2,
  },
  {
    name: 'Uranus',
    position: [0, 0, -21],
    size: 0.8,
    texture: uranusMap,
    orbitSpeed: 0.002,
    rotationSpeed: 0.2,
  },
  {
    name: 'Neptune',
    position: [-24 / Math.sqrt(2), 0, -24 / Math.sqrt(2)],
    size: 0.75,
    texture: neptuneMap,
    orbitSpeed: 0.001,
    rotationSpeed: 0.2,
  },
]

export function Planet({ planet, setFocusedPlanet }) {
    const colorMap = useTexture(planet.texture)
    const meshRef = useRef(null);
    const orbitRef = useRef(null);

    const points =  useMemo(() => {
        const pts = [];
        const segments = 64;
        for (let i =0; i <= segments; i++) {
            const angle = (i / segments) * 2 * Math.PI;
            const x = Math.cos(angle) * Math.sqrt(planet.position[0] ** 2 + planet.position[2] ** 2);
            const z = Math.sin(angle) * Math.sqrt(planet.position[0] ** 2 + planet.position[2] ** 2);
            pts.push([x, 0, z]);
        }
        return pts;
    }, [planet.position]);

    const handleCameraFocus = () => {
        setFocusedPlanet(meshRef.current)
        console.log(`Focusing on ${planet.name}`);
    };

    useFrame((state, delta) => {
        meshRef.current.rotation.y += planet.rotationSpeed * delta;
        orbitRef.current.rotation.y += planet.orbitSpeed * delta;
    })

    return (
       <group key={planet.name} ref={orbitRef} position={[0, 0, 0]}>
        <Line points={points} color="white" lineWidth={0.3} />
            <mesh style={{ cursor: 'pointer' }} ref={meshRef} position={planet.position} onClick={handleCameraFocus} onPointerOver={() =>document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = ""}>
                <sphereGeometry args={[planet.size, 32, 32]} />
                <meshStandardMaterial map={colorMap} />
            </mesh>
       </group>
    )
}