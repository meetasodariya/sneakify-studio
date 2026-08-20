"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useSnapshot } from "valtio";
import { customizerState } from "@/store/customizer";
import * as THREE from "three";

export default function Shoe3D() {
  const snap = useSnapshot(customizerState);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Load the authentic 3D GLTF sneaker model
  const { scene } = useGLTF("/models/shoe.glb") as any;

  // Auto rotation
  useFrame((state, delta) => {
    if (groupRef.current && snap.isAutoRotating) {
      groupRef.current.rotation.y += delta * 0.35;
    }
  });

  // Dynamic PBR styling based on customizer state
  useEffect(() => {
    if (!scene) return;

    scene.traverse((child: any) => {
      if (child.isMesh && child.material) {
        if (!child.userData.clonedMat) {
          child.material = child.material.clone();
          child.userData.clonedMat = true;
          child.castShadow = true;
          child.receiveShadow = true;
        }

        // Active color from customizer
        const activeColor = snap.parts[snap.activePart]?.color || snap.parts.upper?.color || "#FF5722";
        child.material.color = new THREE.Color(activeColor);

        // Material roughness/metalness
        const activeMat = snap.parts[snap.activePart]?.material || "leather";
        switch (activeMat) {
          case "patent":
            child.material.roughness = 0.08;
            child.material.metalness = 0.3;
            break;
          case "suede":
            child.material.roughness = 0.95;
            child.material.metalness = 0.0;
            break;
          case "mesh":
            child.material.roughness = 0.8;
            child.material.metalness = 0.05;
            break;
          default: // leather
            child.material.roughness = 0.35;
            child.material.metalness = 0.1;
            break;
        }

        // Subtle glow when active/hovered
        if (hovered) {
          child.material.emissive = new THREE.Color("#222222");
        } else {
          child.material.emissive = new THREE.Color("#000000");
        }
      }
    });
  }, [scene, snap.parts, snap.activePart, hovered]);

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  const handleClick = (e: any) => {
    e.stopPropagation();
    customizerState.isAutoRotating = false;
  };

  return (
    <group
      ref={groupRef}
      rotation={[0, Math.PI / 3.5, 0]}
      scale={3.6}
      position={[0, -0.2, 0]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/shoe.glb");
