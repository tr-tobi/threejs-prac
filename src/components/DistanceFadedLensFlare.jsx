import { useFrame } from "@react-three/fiber";
import { LensFlare } from "@react-three/postprocessing";
import { useRef } from "react";
import { getSolarSystemOpacity } from "./solarSystemFade";

export function DistanceFadedLensFlare({ strength = 0.2, ...props }) {
  const effectRef = useRef(null);

  useFrame(({ camera }) => {
    if (!effectRef.current) return;

    effectRef.current.blendMode.opacity.value =
      strength * getSolarSystemOpacity(camera.position.length());
  });

  return <LensFlare ref={effectRef} {...props} />;
}
