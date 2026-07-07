import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useDBEStore } from "./BuildingHierarchyStore";
import FacadeInstancer from "./FacadeInstancer";

interface FloorGroupProps {
  floorIndex: number;
  width: number;
  depth: number;
  yOffset: number;
  isPodium: boolean;
}

export default function FloorGroup({ floorIndex, width, depth, yOffset, isPodium }: FloorGroupProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  const hoveredFloor = useDBEStore(state => state.hoveredFloor);
  const selectedFloor = useDBEStore(state => state.selectedFloor);
  const explodedState = useDBEStore(state => state.explodedState);

  // Animation logic for explode and hover
  useFrame(() => {
    if (!groupRef.current) return;
    
    // Target Y calculation based on explode state
    // Higher floors move up more when exploded
    const explodeOffset = explodedState * (floorIndex * 1.5);
    
    // Hover offset (subtle lift)
    const hoverOffset = (hoveredFloor === floorIndex && !selectedFloor) ? 0.2 : 0;
    
    // Selection offset (lift all floors above selected to reveal)
    const selectionOffset = (selectedFloor !== null && floorIndex > selectedFloor) ? 4 : 0;
    
    const targetY = yOffset + explodeOffset + hoverOffset + selectionOffset;
    
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.1);
  });

  return (
    <group 
      ref={groupRef} 
      position={[0, yOffset, 0]}
      onPointerEnter={(e) => { e.stopPropagation(); useDBEStore.getState().setHoveredFloor(floorIndex); }}
      onPointerLeave={(e) => { e.stopPropagation(); useDBEStore.getState().setHoveredFloor(null); }}
      onClick={(e) => { 
        e.stopPropagation(); 
        const currentSelected = useDBEStore.getState().selectedFloor;
        useDBEStore.getState().setSelectedFloor(currentSelected === floorIndex ? null : floorIndex);
      }}
    >
      {/* Floor Slab (Concrete) */}
      <mesh position={[0, -0.2, 0]} receiveShadow castShadow>
        <boxGeometry args={[width, 0.4, depth]} />
        <meshStandardMaterial color="#2a2e35" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Lift & Stair Core (Internal) */}
      {!isPodium && (
        <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[width * 0.3, 3.6, depth * 0.3]} />
          <meshStandardMaterial color="#1a1c20" roughness={0.8} />
        </mesh>
      )}

      {/* Procedural Facade */}
      <FacadeInstancer width={width} depth={depth} isPodium={isPodium} floorIndex={floorIndex} />
    </group>
  );
}
