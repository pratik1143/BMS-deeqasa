"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, RoundedBox, Html } from "@react-three/drei";
import * as THREE from "three";

// A single procedural floor of the building
function BuildingFloor({
  position,
  floorNumber,
  isHovered,
  setHovered
}: {
  position: [number, number, number],
  floorNumber: number,
  isHovered: boolean,
  setHovered: (n: number | null) => void
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (isHovered && meshRef.current) {
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, 0.1, 0.1);
    } else if (meshRef.current) {
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, 0, 0.1);
    }
  });

  return (
    <group position={position}>
      <RoundedBox
        ref={meshRef}
        args={[3, 0.4, 3]}
        radius={0.02}
        smoothness={4}
        onPointerEnter={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHovered(floorNumber); document.body.style.cursor = 'pointer'; }}
        onPointerLeave={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHovered(null); document.body.style.cursor = 'auto'; }}
        onPointerUp={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); alert(`Viewing Floor ${floorNumber} Telemetry`); }}
      >
        {/* Dark Enterprise Glass */}
        <meshPhysicalMaterial
          color={isHovered ? "#3B82F6" : "#0F1115"}
          metalness={1}
          roughness={0.1}
          transmission={0.9}
          ior={1.5}
          thickness={0.5}
          envMapIntensity={2}
          clearcoat={1}
          emissive={isHovered ? "#1D4ED8" : "#0A0C10"}
          emissiveIntensity={isHovered ? 0.8 : 0.2}
        />
      </RoundedBox>

      {/* Central Core (Elevator Shaft) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 0.4, 1.2]} />
        <meshStandardMaterial color="#161A23" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Floor Label on Hover */}
      {isHovered && (
        <Html position={[2, 0, 0]} center>
          <div className="bg-[#0F1115] text-white text-[10px] font-mono px-2 py-1 rounded border border-[#2A3140] shadow-2xl flex items-center gap-2 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            FLR {floorNumber}
            <span className="text-gray-500">|</span>
            <span className="text-emerald-500">OK</span>
          </div>
        </Html>
      )}
    </group>
  );
}

// Procedural Tower Assembly
function ProceduralTower() {
  const [hoveredFloor, setHoveredFloor] = useState<number | null>(null);
  const totalFloors = 12;
  const floorSpacing = 0.45;

  return (
    <group position={[0, -2, 0]}>
      {/* Ground Base */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[4, 0.4, 4]} />
        <meshStandardMaterial color="#334155" roughness={0.8} />
      </mesh>

      {/* Generate Floors Dynamically */}
      {Array.from({ length: totalFloors }).map((_, i) => (
        <BuildingFloor
          key={i}
          position={[0, i * floorSpacing + 0.2, 0]}
          floorNumber={i + 1}
          isHovered={hoveredFloor === i + 1}
          setHovered={setHoveredFloor}
        />
      ))}
    </group>
  );
}

export default function ThreeBuildingEngine() {
  return (
    <div className="w-full h-full absolute inset-0 rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing">
      <Canvas shadows camera={{ position: [8, 5, 8], fov: 45 }}>
        {/* Beautiful Lighting Setup */}
        <ambientLight intensity={0.4} />
        <directionalLight
          castShadow
          position={[5, 10, 5]}
          intensity={1.5}
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#3B82F6" />

        {/* Procedural Building */}
        <ProceduralTower />

        {/* Studio Environment & Reflections */}
        <Environment preset="city" />

        {/* High-quality contact shadows on the ground */}
        <ContactShadows
          position={[0, -2.2, 0]}
          opacity={0.7}
          scale={20}
          blur={2}
          far={4}
          color="#0F172A"
        />

        {/* Smooth Camera Controls */}
        <OrbitControls
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2 - 0.1}
          minDistance={5}
          maxDistance={15}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
