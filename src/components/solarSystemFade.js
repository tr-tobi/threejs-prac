import { MathUtils } from "three";

export const SOLAR_SYSTEM_FADE_START = 120;
export const SOLAR_SYSTEM_FADE_END = 350;

export function getSolarSystemOpacity(cameraDistance) {
  return 1 - MathUtils.smoothstep(
    cameraDistance,
    SOLAR_SYSTEM_FADE_START,
    SOLAR_SYSTEM_FADE_END,
  );
}
