"use client";

import React, { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Float, Center, OrbitControls } from "@react-three/drei";
import { useSnapshot } from "valtio";
import { customizerState, partLabels } from "@/store/customizer";
import ProceduralShoe from "./ProceduralShoe";
import { RotateCcw, Pause, Eye, RotateCw, Camera } from "lucide-react";
import styles from "./CustomizerCanvas.module.css";
import * as THREE from "three";

export default function CustomizerCanvas() {
  const snap = useSnapshot(customizerState);
  const controlsRef = useRef<any>(null);

  const toggleAutoRotate = () => {
    customizerState.isAutoRotating = !snap.isAutoRotating;
  };

  const resetRotation = () => {
    customizerState.isAutoRotating = false;
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const setCameraAngle = (angle: "side" | "front" | "top" | "heel" | "perspective") => {
    customizerState.isAutoRotating = false;
    if (!controlsRef.current) return;

    switch (angle) {
      case "side":
        controlsRef.current.setAzimuthalAngle(Math.PI / 2);
        controlsRef.current.setPolarAngle(Math.PI / 2.2);
        break;
      case "front":
        controlsRef.current.setAzimuthalAngle(0);
        controlsRef.current.setPolarAngle(Math.PI / 2.3);
        break;
      case "heel":
        controlsRef.current.setAzimuthalAngle(Math.PI);
        controlsRef.current.setPolarAngle(Math.PI / 2.2);
        break;
      case "top":
        controlsRef.current.setAzimuthalAngle(Math.PI / 4);
        controlsRef.current.setPolarAngle(0.2);
        break;
      default:
        controlsRef.current.setAzimuthalAngle(Math.PI / 4);
        controlsRef.current.setPolarAngle(Math.PI / 2.5);
        break;
    }
  };

  return (
    <div className={styles.canvasWrapper}>
      {/* Top Left View Controls */}
      <div className={styles.overlayControls}>
        <button
          className={`${styles.controlBtn} ${snap.isAutoRotating ? styles.activeBtn : ""}`}
          onClick={toggleAutoRotate}
          title="Toggle Auto Rotate"
        >
          {snap.isAutoRotating ? <Pause size={14} /> : <RotateCw size={14} />}
          <span>{snap.isAutoRotating ? "Pause Spin" : "Auto Spin"}</span>
        </button>

        <button className={styles.controlBtn} onClick={resetRotation} title="Reset View">
          <RotateCcw size={14} />
          <span>Reset View</span>
        </button>
      </div>

      {/* Quick Camera Angle Bar */}
      <div className={styles.cameraAngleBar}>
        <span className={styles.angleLabel}><Camera size={12} /> View:</span>
        <button className={styles.angleBtn} onClick={() => setCameraAngle("side")}>Side</button>
        <button className={styles.angleBtn} onClick={() => setCameraAngle("perspective")}>3/4</button>
        <button className={styles.angleBtn} onClick={() => setCameraAngle("front")}>Toe</button>
        <button className={styles.angleBtn} onClick={() => setCameraAngle("top")}>Top</button>
        <button className={styles.angleBtn} onClick={() => setCameraAngle("heel")}>Heel</button>
      </div>

      {/* Part indicator tag */}
      <div className={styles.partIndicator}>
        <Eye size={13} />
        <span>Editing: <strong>{partLabels[snap.activePart]?.toUpperCase() || snap.activePart.toUpperCase()}</strong></span>
      </div>

      {/* Three.js WebGL Canvas */}
      <Canvas
        camera={{ position: [0, 0.4, 3.2], fov: 36 }}
        shadows
        className={styles.canvas}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
      >
        <color attach="background" args={["#0c0c10"]} />

        {/* ================= STUDIO LIGHTING RIG ================= */}
        {/* Soft Ambient Fill */}
        <ambientLight intensity={0.85} color="#f8fafc" />

        {/* Main Overhead Key Light */}
        <directionalLight
          position={[4, 7, 5]}
          intensity={2.4}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0001}
        />

        {/* Soft Fill Light */}
        <directionalLight position={[-4, 4, 3]} intensity={1.2} color="#e2e8f0" />

        {/* Back Rim / Edge Light */}
        <directionalLight position={[0, 6, -6]} intensity={1.8} color="#ffffff" />

        {/* High-End Warm & Cool Accent Point Lights */}
        <pointLight position={[-3, 2, 2]} intensity={0.8} color="#FF6B2C" distance={8} />
        <pointLight position={[3, 1.5, -2]} intensity={0.6} color="#6366F1" distance={8} />
        <pointLight position={[0, 4, 0]} intensity={1.0} color="#ffffff" distance={6} />

        {/* Hemisphere Light for Realistic Ground Bounce */}
        <hemisphereLight args={["#ffffff", "#1e293b", 0.6]} />

        {/* Sneaker with Floating Levitation Animation */}
        <Float speed={1.2} rotationIntensity={0.04} floatIntensity={0.06}>
          <Center>
            <ProceduralShoe />
          </Center>
        </Float>

        {/* Realistic Floor Contact Shadows */}
        <ContactShadows
          position={[0, -0.65, 0]}
          opacity={0.6}
          scale={7}
          blur={2.4}
          far={3}
        />

        {/* Illuminated Showroom Pedestal Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.64, 0]} receiveShadow>
          <ringGeometry args={[0.7, 2.2, 64]} />
          <meshStandardMaterial
            color="#FF5722"
            transparent
            opacity={0.06}
            emissive="#FF5722"
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.645, 0]} receiveShadow>
          <circleGeometry args={[2.5, 64]} />
          <meshStandardMaterial color="#111827" roughness={0.8} />
        </mesh>

        <OrbitControls
          ref={controlsRef}
          makeDefault
          enablePan={false}
          minDistance={1.8}
          maxDistance={5.5}
          minPolarAngle={Math.PI / 7}
          maxPolarAngle={Math.PI / 2 + 0.05}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>

      {/* Helper hint */}
      <div className={styles.canvasHint}>
        <span>Drag to rotate • Scroll to zoom • Click any sneaker part to edit</span>
      </div>
    </div>
  );
}
