import { useFrame, useThree } from "@react-three/fiber";
import {  useEffect, useRef } from "react";
import { Vector3 } from "three";

export function CameraFollower({ target, controlsRef }) {
  const { camera } = useThree();
  const previousPosition = useRef(new Vector3());
  const currentPosition = useRef(new Vector3());
  const deltaPosition = useRef(new Vector3());
  const transitionCameraTarget = useRef(new Vector3());
  const transitionStartCamera = useRef(new Vector3());
  const transitionStartTarget = useRef(new Vector3());
  const transitionElapsed = useRef(0);
  const isTransitioning = useRef(false);

  useEffect(() => {
    if (!target || !controlsRef.current) return;

    target.getWorldPosition(previousPosition.current);
    transitionStartCamera.current.copy(camera.position);
    transitionStartTarget.current.copy(controlsRef.current.target);
    transitionElapsed.current = 0;
    isTransitioning.current = true;
  }, [camera, controlsRef, target]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!target || !controls) return;

    target.getWorldPosition(currentPosition.current);

    if (isTransitioning.current) {
      transitionElapsed.current += delta;
      const progress = Math.min(transitionElapsed.current / 1.2, 1);
      const easedProgress = progress * progress * (3 - 2 * progress);
      transitionCameraTarget.current.copy(currentPosition.current);
      transitionCameraTarget.current.y += 2;
      transitionCameraTarget.current.z += 15;

      camera.position.lerpVectors(
        transitionStartCamera.current,
        transitionCameraTarget.current,
        easedProgress,
      );
      controls.target.lerpVectors(
        transitionStartTarget.current,
        currentPosition.current,
        easedProgress,
      );

      if (progress === 1) {
        isTransitioning.current = false;
      }
    } else {
      deltaPosition.current.subVectors(
        currentPosition.current,
        previousPosition.current,
      );
      camera.position.add(deltaPosition.current);
      controls.target.add(deltaPosition.current);
    }

    previousPosition.current.copy(currentPosition.current);
    controls.update();
  });

  return null;
}