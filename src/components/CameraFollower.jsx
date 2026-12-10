import { useFrame, useThree } from "@react-three/fiber";
import {  useEffect, useRef } from "react";
import { Vector3 } from "three";

export function CameraFollower({ target, controlsRef }) {
  const { camera } = useThree();
  const previousPosition = useRef(new Vector3());
  const currentPosition = useRef(new Vector3());
  const deltaPosition = useRef(new Vector3());

  useEffect(() => {
    if (!target || !controlsRef.current) return;

    target.getWorldPosition(previousPosition.current);
    camera.position.set(
      previousPosition.current.x,
      previousPosition.current.y + 2,
      previousPosition.current.z + 15,
    );
    controlsRef.current.target.copy(previousPosition.current);
    controlsRef.current.update();
  }, [camera, controlsRef, target]);

  useFrame(() => {
    if (!target || !controlsRef.current) return;

    target.getWorldPosition(currentPosition.current);
    deltaPosition.current.subVectors(
      currentPosition.current,
      previousPosition.current,
    );
    camera.position.add(deltaPosition.current);
    controlsRef.current.target.add(deltaPosition.current);
    controlsRef.current.update();
    previousPosition.current.copy(currentPosition.current);
  });

  return null;
}