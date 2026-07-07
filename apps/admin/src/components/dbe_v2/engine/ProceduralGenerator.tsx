import { useDBEV2Store } from "./BuildingHierarchyStore";
import FacadeEngine from "./FacadeEngine";
import * as THREE from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function ProceduralGenerator() {
  const floors = useDBEV2Store(state => state.floors);
  const width = useDBEV2Store(state => state.width);
  const depth = useDBEV2Store(state => state.depth);
  const height = useDBEV2Store(state => state.height);
  const podium = useDBEV2Store(state => state.podium);
  const parkingLevels = useDBEV2Store(state => state.parkingLevels);

  return (
    <group position={[0, 0, 0]}>
      {Array.from({ length: floors }).map((_, i) => {
        const isPodium = podium && i < parkingLevels;
        // Podium is wider
        const currentWidth = isPodium ? width + 20 : width;
        const currentDepth = isPodium ? depth + 20 : depth;
        // Mechanical floors every 15 floors (e.g. 15, 30)
        const isMechanical = i > 0 && i % 15 === 0;

        return (
          <FloorGroup
            key={i}
            floorIndex={i}
            width={currentWidth}
            depth={currentDepth}
            height={height}
            yOffset={i * height}
            isPodium={isPodium}
            isMechanical={isMechanical}
          />
        );
      })}
    </group>
  );
}

function FloorGroup({ floorIndex, width, depth, height, yOffset, isPodium, isMechanical }: any) {
  const groupRef = useRef<THREE.Group>(null);
  const explodedState = useDBEV2Store(state => state.explodedState);

  useFrame(() => {
    if (!groupRef.current) return;
    const explodeOffset = explodedState * (floorIndex * 2.0); // Y spacing when exploded
    const targetY = yOffset + explodeOffset;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.1);
  });

  return (
    <group ref={groupRef} position={[0, yOffset, 0]}>
      {/* Floor Slab */}
      <mesh position={[0, -0.2, 0]} receiveShadow castShadow>
        <boxGeometry args={[width, 0.4, depth]} />
        <meshStandardMaterial color="#1a1c20" roughness={0.9} />
      </mesh>

      {/* Core */}
      {!isPodium && (
        <mesh position={[0, height / 2, 0]} receiveShadow castShadow>
          <boxGeometry args={[width * 0.3, height, depth * 0.3]} />
          <meshStandardMaterial color="#111" roughness={0.8} />
        </mesh>
      )}

      {/* Facade */}
      {!isMechanical ? (
        <FacadeEngine 
          floorIndex={floorIndex} 
          width={width} 
          depth={depth} 
          height={height} 
          isPodium={isPodium} 
        />
      ) : (
        // Mechanical Floor Louvers (Simplified)
        <mesh position={[0, height / 2, 0]} receiveShadow castShadow>
          <boxGeometry args={[width - 0.5, height, depth - 0.5]} />
          <meshStandardMaterial color="#222" metalness={0.8} roughness={0.5} wireframe={true} />
        </mesh>
      )}
    </group>
  );
}
