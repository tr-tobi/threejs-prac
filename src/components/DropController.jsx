import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

export function DropController({ dropRequest, onDrop }) {
  const { camera, gl, raycaster } = useThree();

  useEffect(() => {
    if (!dropRequest) return;

    const { clientX, clientY, planetIndex } = dropRequest;
    const bounds = gl.domElement.getBoundingClientRect();
    const isInsideCanvas =
      clientX >= bounds.left &&
      clientX <= bounds.right &&
      clientY >= bounds.top &&
      clientY <= bounds.bottom;

    if (!isInsideCanvas || bounds.width === 0 || bounds.height === 0) {
      onDrop({ planetIndex, point: null });
      return;
    }

    const pointer = new THREE.Vector2(
      ((clientX - bounds.left) / bounds.width) * 2 - 1,
      -((clientY - bounds.top) / bounds.height) * 2 + 1,
    );

    raycaster.setFromCamera(pointer, camera);

    const orbitPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const intersection = raycaster.ray.intersectPlane(
      orbitPlane,
      new THREE.Vector3(),
    );

    onDrop({
      planetIndex,
      point: intersection
        ? { x: intersection.x, y: intersection.y, z: intersection.z }
        : null,
    });
  }, [camera, dropRequest, gl, onDrop, raycaster]);

  return null;
}
