"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useSnapshot } from "valtio";
import { customizerState } from "@/store/customizer";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function ProceduralShoe() {
  const snap = useSnapshot(customizerState);
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);

  // Smooth studio auto-rotation
  useFrame((state, delta) => {
    if (groupRef.current && snap.isAutoRotating) {
      groupRef.current.rotation.y += delta * 0.35;
    }
  });

  const getPartColor = (partName: string) => {
    return snap.parts[partName]?.color || "#FAFAFA";
  };

  const getPartMaterialProps = (partName: string) => {
    const mat = snap.parts[partName]?.material || "leather";
    switch (mat) {
      case "patent":
        return { roughness: 0.06, metalness: 0.25 };
      case "suede":
        return { roughness: 0.95, metalness: 0.0 };
      case "mesh":
        return { roughness: 0.8, metalness: 0.05 };
      case "rubber":
        return { roughness: 0.65, metalness: 0.05 };
      case "flat":
        return { roughness: 0.6, metalness: 0.0 };
      default: // leather
        return { roughness: 0.35, metalness: 0.08 };
    }
  };

  const isSelected = (partName: string) => snap.activePart === partName;
  const isHovered = (partName: string) => hoveredPart === partName;

  const handlePointerOver = (e: any, partName: string) => {
    e.stopPropagation();
    setHoveredPart(partName);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    setHoveredPart(null);
    document.body.style.cursor = "auto";
  };

  const handleClick = (e: any, partName: string) => {
    e.stopPropagation();
    customizerState.activePart = partName;
    customizerState.isAutoRotating = false;
  };

  // ====================================================
  // 1. SNEAKER SOLE FOOTPRINT CONTOUR
  // ====================================================
  const soleShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -1.2);
    s.bezierCurveTo(0.42, -1.2, 0.46, -0.9, 0.44, -0.45);
    s.bezierCurveTo(0.42, -0.1, 0.38, 0.2, 0.42, 0.5);
    s.bezierCurveTo(0.46, 0.8, 0.56, 1.1, 0.56, 1.35);
    s.bezierCurveTo(0.54, 1.58, 0.36, 1.72, 0, 1.72);
    s.bezierCurveTo(-0.36, 1.72, -0.54, 1.58, -0.56, 1.35);
    s.bezierCurveTo(-0.56, 1.1, -0.46, 0.8, -0.42, 0.5);
    s.bezierCurveTo(-0.38, 0.2, -0.42, -0.1, -0.44, -0.45);
    s.bezierCurveTo(-0.46, -0.9, -0.42, -1.2, 0, -1.2);
    return s;
  }, []);

  const outsoleExtrude = useMemo(
    () => ({ depth: 0.08, bevelEnabled: true, bevelSegments: 4, bevelSize: 0.015, bevelThickness: 0.015 }),
    []
  );

  const midsoleExtrude = useMemo(
    () => ({ depth: 0.22, bevelEnabled: true, bevelSegments: 5, bevelSize: 0.025, bevelThickness: 0.025 }),
    []
  );

  // ====================================================
  // 2. NIKE SWOOSH PROFILE (Side Profile Curve)
  // ====================================================
  const swooshShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.50, 0.38); // tail near heel
    s.bezierCurveTo(-0.20, 0.18, 0.10, 0.14, 0.38, 0.20);
    s.bezierCurveTo(0.52, 0.24, 0.64, 0.34, 0.70, 0.42); // tip
    s.lineTo(0.68, 0.44);
    s.bezierCurveTo(0.56, 0.32, 0.42, 0.26, 0.30, 0.26);
    s.bezierCurveTo(0.06, 0.24, -0.20, 0.28, -0.45, 0.46);
    s.bezierCurveTo(-0.49, 0.50, -0.53, 0.55, -0.56, 0.62);
    s.bezierCurveTo(-0.54, 0.50, -0.52, 0.44, -0.50, 0.38);
    return s;
  }, []);

  const swooshExtrude = useMemo(
    () => ({ depth: 0.025, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.006, bevelThickness: 0.006 }),
    []
  );

  // ====================================================
  // 3. SNEAKER UPPER SIDE PROFILE SHAPE
  // ====================================================
  const upperSideShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.05, 0.0);
    s.bezierCurveTo(-1.10, 0.22, -1.02, 0.50, -0.80, 0.56);
    s.bezierCurveTo(-0.65, 0.58, -0.45, 0.42, -0.30, 0.40);
    s.bezierCurveTo(-0.15, 0.40, 0.12, 0.32, 0.35, 0.24);
    s.bezierCurveTo(0.65, 0.16, 1.05, 0.10, 1.25, 0.0);
    s.lineTo(-1.05, 0.0);
    return s;
  }, []);

  const upperExtrude = useMemo(
    () => ({ depth: 0.84, bevelEnabled: true, bevelSegments: 6, bevelSize: 0.04, bevelThickness: 0.04 }),
    []
  );

  // ====================================================
  // 4. TOE BOX VAMP SHAPE
  // ====================================================
  const toeBoxShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0.35, 0.0);
    s.bezierCurveTo(0.40, 0.22, 0.65, 0.18, 0.85, 0.13);
    s.bezierCurveTo(1.05, 0.08, 1.22, 0.04, 1.25, 0.0);
    s.lineTo(0.35, 0.0);
    return s;
  }, []);

  const toeBoxExtrude = useMemo(
    () => ({ depth: 0.72, bevelEnabled: true, bevelSegments: 5, bevelSize: 0.03, bevelThickness: 0.03 }),
    []
  );

  // Perforation dots matrix
  const perforations = useMemo(() => {
    const dots: [number, number, number][] = [];
    const rows = [
      { x: 1.15, count: 3, spread: 0.18 },
      { x: 1.00, count: 5, spread: 0.32 },
      { x: 0.85, count: 7, spread: 0.44 },
      { x: 0.70, count: 7, spread: 0.48 },
      { x: 0.55, count: 5, spread: 0.38 },
      { x: 0.42, count: 3, spread: 0.24 },
    ];

    rows.forEach((row) => {
      const step = row.spread / (row.count - 1 || 1);
      const startZ = -row.spread / 2;
      for (let i = 0; i < row.count; i++) {
        const z = row.count === 1 ? 0 : startZ + i * step;
        const y = 0.26 - (row.x - 0.35) * 0.14;
        dots.push([row.x, y, z]);
      }
    });
    return dots;
  }, []);

  // Laces rows
  const laceRows = useMemo(() => [
    { x: 0.35, y: 0.24, width: 0.42 },
    { x: 0.20, y: 0.30, width: 0.45 },
    { x: 0.05, y: 0.36, width: 0.48 },
    { x: -0.10, y: 0.42, width: 0.50 },
    { x: -0.25, y: 0.48, width: 0.52 },
  ], []);

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} rotation={[0, Math.PI / 4, 0]} scale={1.3}>
      {/* ==================================================== */}
      {/* 1. OUTSOLE (Rubber Base Tread) */}
      {/* ==================================================== */}
      <group
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
        position={[0, -0.06, 0]}
        onPointerOver={(e) => handlePointerOver(e, "outsole")}
        onPointerOut={handlePointerOut}
        onClick={(e) => handleClick(e, "outsole")}
      >
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={[soleShape, outsoleExtrude]} />
          <meshStandardMaterial
            color={getPartColor("outsole")}
            {...getPartMaterialProps("outsole")}
            emissive={isSelected("outsole") || isHovered("outsole") ? "#2a2a2a" : "#000000"}
          />
        </mesh>
      </group>

      {/* ==================================================== */}
      {/* 2. MIDSOLE (AF-1 Platform with Embossed AIR Badge) */}
      {/* ==================================================== */}
      <group
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
        position={[0, 0.04, 0]}
        onPointerOver={(e) => handlePointerOver(e, "midsole")}
        onPointerOut={handlePointerOut}
        onClick={(e) => handleClick(e, "midsole")}
      >
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={[soleShape, midsoleExtrude]} />
          <meshStandardMaterial
            color={getPartColor("midsole")}
            {...getPartMaterialProps("midsole")}
            emissive={isSelected("midsole") || isHovered("midsole") ? "#2a2a2a" : "#000000"}
          />
        </mesh>
      </group>

      {/* Midsole Lateral "AIR" Embossed Accent */}
      <group position={[-0.45, 0.16, 0.48]}>
        <mesh position={[0.22, 0, 0]}>
          <boxGeometry args={[0.26, 0.035, 0.02]} />
          <meshStandardMaterial color="#64748B" roughness={0.5} />
        </mesh>
        <Text
          position={[0, 0, 0.015]}
          fontSize={0.065}
          color="#475569"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          AIR
        </Text>
      </group>

      {/* ==================================================== */}
      {/* 3. SOLID UPPER BODY & QUARTERS */}
      {/* ==================================================== */}
      <group
        position={[0, 0.22, -0.42]}
        onPointerOver={(e) => handlePointerOver(e, "upper")}
        onPointerOut={handlePointerOut}
        onClick={(e) => handleClick(e, "upper")}
      >
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={[upperSideShape, upperExtrude]} />
          <meshStandardMaterial
            color={getPartColor("upper")}
            {...getPartMaterialProps("upper")}
            emissive={isSelected("upper") || isHovered("upper") ? "#222222" : "#000000"}
          />
        </mesh>
      </group>

      {/* ==================================================== */}
      {/* 4. TOE BOX / VAMP (Perforated Sloping Front) */}
      {/* ==================================================== */}
      <group
        position={[0, 0.24, -0.36]}
        onPointerOver={(e) => handlePointerOver(e, "toebox")}
        onPointerOut={handlePointerOut}
        onClick={(e) => handleClick(e, "toebox")}
      >
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={[toeBoxShape, toeBoxExtrude]} />
          <meshStandardMaterial
            color={getPartColor("toebox")}
            {...getPartMaterialProps("toebox")}
            emissive={isSelected("toebox") || isHovered("toebox") ? "#222222" : "#000000"}
          />
        </mesh>

        {/* Perforations Dots */}
        {perforations.map(([px, py, pz], idx) => (
          <mesh key={`pdot-${idx}`} position={[px, py + 0.02, pz + 0.36]}>
            <cylinderGeometry args={[0.012, 0.012, 0.01, 8]} />
            <meshStandardMaterial color="#1E293B" roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* ==================================================== */}
      {/* 5. TONGUE & BRAND TAG */}
      {/* ==================================================== */}
      <group
        position={[-0.05, 0.58, 0]}
        rotation={[0, 0, -0.42]}
        onPointerOver={(e) => handlePointerOver(e, "tongue")}
        onPointerOut={handlePointerOut}
        onClick={(e) => handleClick(e, "tongue")}
      >
        {/* Padded Tongue */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.10, 0.42]} />
          <meshStandardMaterial
            color={getPartColor("tongue")}
            {...getPartMaterialProps("tongue")}
            emissive={isSelected("tongue") || isHovered("tongue") ? "#222222" : "#000000"}
          />
        </mesh>

        {/* Woven Sneaker Tag */}
        <mesh position={[0.26, 0.055, 0]}>
          <boxGeometry args={[0.18, 0.02, 0.22]} />
          <meshStandardMaterial color="#FF5722" roughness={0.3} />
        </mesh>
        <Text
          position={[0.26, 0.068, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.05}
          color="#FFFFFF"
          fontWeight="bold"
          anchorX="center"
          anchorY="middle"
        >
          SNEAK
        </Text>
      </group>

      {/* ==================================================== */}
      {/* 6. LACES, EYELETS & AF-1 DUBRAE */}
      {/* ==================================================== */}
      <group
        onPointerOver={(e) => handlePointerOver(e, "laces")}
        onPointerOut={handlePointerOut}
        onClick={(e) => handleClick(e, "laces")}
      >
        {/* Eyelets & Laces Bands */}
        {laceRows.map((row, idx) => (
          <group key={`lacerow-${idx}`}>
            {/* Metallic Eyelets */}
            <mesh position={[row.x, row.y + 0.22, row.width / 2]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.024, 0.008, 8, 16]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.15} />
            </mesh>
            <mesh position={[row.x, row.y + 0.22, -row.width / 2]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.024, 0.008, 8, 16]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.15} />
            </mesh>

            {/* Lace Band */}
            <mesh position={[row.x, row.y + 0.24, 0]} castShadow>
              <boxGeometry args={[0.05, 0.035, row.width - 0.02]} />
              <meshStandardMaterial
                color={getPartColor("laces")}
                {...getPartMaterialProps("laces")}
                emissive={isSelected("laces") || isHovered("laces") ? "#222222" : "#000000"}
              />
            </mesh>
          </group>
        ))}

        {/* Metallic AF-1 Dubrae Charm */}
        <group position={[0.40, 0.48, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.04, 0.06, 0.18]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.1} />
          </mesh>
          <Text
            position={[0.022, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            fontSize={0.032}
            color="#0F172A"
            fontWeight="bold"
            anchorX="center"
            anchorY="middle"
          >
            AF-1
          </Text>
        </group>
      </group>

      {/* ==================================================== */}
      {/* 7. LATERAL SWOOSH (Right Side) */}
      {/* ==================================================== */}
      <group
        position={[0, 0.20, 0.44]}
        onPointerOver={(e) => handlePointerOver(e, "swoosh")}
        onPointerOut={handlePointerOut}
        onClick={(e) => handleClick(e, "swoosh")}
      >
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={[swooshShape, swooshExtrude]} />
          <meshStandardMaterial
            color={getPartColor("swoosh")}
            {...getPartMaterialProps("swoosh")}
            emissive={isSelected("swoosh") || isHovered("swoosh") ? "#222222" : "#000000"}
          />
        </mesh>
      </group>

      {/* ==================================================== */}
      {/* 8. MEDIAL SWOOSH (Left Side - Mirrored) */}
      {/* ==================================================== */}
      <group
        position={[0, 0.20, -0.44]}
        scale={[1, 1, -1]}
        onPointerOver={(e) => handlePointerOver(e, "swoosh")}
        onPointerOut={handlePointerOut}
        onClick={(e) => handleClick(e, "swoosh")}
      >
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={[swooshShape, swooshExtrude]} />
          <meshStandardMaterial
            color={getPartColor("swoosh")}
            {...getPartMaterialProps("swoosh")}
            emissive={isSelected("swoosh") || isHovered("swoosh") ? "#222222" : "#000000"}
          />
        </mesh>
      </group>

      {/* ==================================================== */}
      {/* 9. HEEL TAB & PERSONAL ENGRAVED TEXT */}
      {/* ==================================================== */}
      <group position={[-1.02, 0.64, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.18, 0.04]} />
          <meshStandardMaterial
            color={getPartColor("swoosh")}
            {...getPartMaterialProps("swoosh")}
          />
        </mesh>

        <Text
          position={[0, 0, -0.024]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.055}
          color="#FFFFFF"
          fontWeight="bold"
          letterSpacing={0.12}
          anchorX="center"
          anchorY="middle"
        >
          {snap.text.content.trim() ? snap.text.content.toUpperCase() : "NIKE"}
        </Text>
      </group>
    </group>
  );
}
