import mercuryMap from "./assets/mercurymap.jpg";
import venusMap from "./assets/venusmap.jpg";
import earthMap from "./assets/earthmap.jpg";
import marsMap from "./assets/marsmap.png";
import jupiterMap from "./assets/jupitermap.png";
import saturnMap from "./assets/saturnmap.png";
import uranusMap from "./assets/uranusmap.jpg";
import neptuneMap from "./assets/neptunemap.jpg";
import milkyway from "./assets/milkyway.jpg";
import milkyway2 from "./assets/milkywayPlane.png";
export const milkywayPan = milkyway;
export const milkywayPlane = milkyway2;

import { MathUtils } from "three";


export const SOLAR_SYSTEM_FADE_START = 120;
export const SOLAR_SYSTEM_FADE_END = 350;

const ORBIT_SPACING = 2;

export const planetData = [
  {
    name: "Mercury",
    position: [-5 * ORBIT_SPACING, 0, 0],
    size: 0.25,
    texture: mercuryMap,
    orbitSpeed: 1.057,
    rotationSpeed: 0.26,
    axialTilt: (23.5 * Math.PI) / 180,
  },
  {
    name: "Venus",
    position: [
      (-7 / Math.sqrt(2)) * ORBIT_SPACING,
      0,
      (7 / Math.sqrt(2)) * ORBIT_SPACING,
    ],
    size: 0.38,
    texture: venusMap,
    orbitSpeed: 0.574,
    rotationSpeed: -0.145,
    axialTilt: (23.5 * Math.PI) / 180,
  },
  {
    name: "Earth",
    position: [0, 0, 10 * ORBIT_SPACING],
    size: 0.4,
    texture: earthMap,
    axialTilt: (23.5 * Math.PI) / 180,
    orbitSpeed: 0.419,
    rotationSpeed: 2.094,
    scale: 0.09 / ORBIT_SPACING,
  },
  {
    name: "Mars",
    position: [
      (12 / Math.sqrt(2)) * ORBIT_SPACING,
      0,
      (12 / Math.sqrt(2)) * ORBIT_SPACING,
    ],
    size: 0.3,
    texture: marsMap,
    orbitSpeed: 0.278,
    rotationSpeed: 2.055,
    scale: 0.08 / ORBIT_SPACING,
    axialTilt: (23.5 * Math.PI) / 180,
  },
  {
    name: "Jupiter",
    position: [16 * ORBIT_SPACING, 0, 0],
    size: 1.15,
    texture: jupiterMap,
    orbitSpeed: 0.084,
    rotationSpeed: 3.21,
    axialTilt: (23.5 * Math.PI) / 180,
  },
  {
    name: "Saturn",
    position: [
      (18 / Math.sqrt(2)) * ORBIT_SPACING,
      0,
      (-18 / Math.sqrt(2)) * ORBIT_SPACING,
    ],
    size: 0.95,
    texture: saturnMap,
    orbitSpeed: 0.047,
    rotationSpeed: 3.05,
    axialTilt: (23.5 * Math.PI) / 180,
  },
  {
    name: "Uranus",
    position: [0, 0, -21 * ORBIT_SPACING],
    size: 0.65,
    texture: uranusMap,
    orbitSpeed: 0.024,
    rotationSpeed: -2.42,
    axialTilt: (23.5 * Math.PI) / 180,
  },
  {
    name: "Neptune",
    position: [
      (-24 / Math.sqrt(2)) * ORBIT_SPACING,
      0,
      (-24 / Math.sqrt(2)) * ORBIT_SPACING,
    ],
    size: 0.62,
    texture: neptuneMap,
    orbitSpeed: 0.015,
    rotationSpeed: 2.515,
    axialTilt: (23.5 * Math.PI) / 180,
  },
];

export function getSolarSystemOpacity(cameraDistance) {
  return 1 - MathUtils.smoothstep(
    cameraDistance,
    SOLAR_SYSTEM_FADE_START,
    SOLAR_SYSTEM_FADE_END,
  )
}