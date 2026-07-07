import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { useDBEStore } from "./BuildingHierarchyStore";

interface FacadeInstancerProps {
  width: number;
  depth: number;
  isPodium: boolean;
  floorIndex: number;
}

export default function FacadeInstancer({ width, depth, isPodium, floorIndex }: FacadeInstancerProps) {
  const glassPercentage = useDBEStore(state => state.glassPercentage);
  const hoveredFloor = useDBEStore(state => state.hoveredFloor);
  
  const glassRef = useRef<THREE.InstancedMesh>(null);
  const mullionRef = useRef<THREE.InstancedMesh>(null);

  // Constants
  const floorHeight = 3.6;
  const panelWidth = 2.0; // Standard facade grid width
  
  // Calculate panels per side
  const panelsX = Math.floor(width / panelWidth);
  const panelsZ = Math.floor(depth / panelWidth);
  
  const totalPanels = (panelsX * 2) + (panelsZ * 2);

  const matrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const gMatrices: THREE.Matrix4[] = [];
    const mMatrices: THREE.Matrix4[] = [];
    
    // Helper to generate panels along an edge
    const addEdge = (count: number, startX: number, startZ: number, stepX: number, stepZ: number, rotationY: number) => {
      for (let i = 0; i < count; i++) {
        const px = startX + (i * stepX);
        const pz = startZ + (i * stepZ);
        const py = floorHeight / 2;
        
        dummy.position.set(px, py, pz);
        dummy.rotation.y = rotationY;
        dummy.updateMatrix();
        
        // Glass Panel (Full height, slightly recessed)
        dummy.scale.set(panelWidth - 0.1, floorHeight, 1);
        gMatrices.push(dummy.matrix.clone());
        
        // Vertical Mullions (at the edges of the panel)
        dummy.scale.set(0.1, floorHeight, 0.2);
        dummy.position.set(px - (panelWidth/2), py, pz);
        dummy.updateMatrix();
        mMatrices.push(dummy.matrix.clone());
      }
    };

    const hW = (panelsX * panelWidth) / 2;
    const hD = (panelsZ * panelWidth) / 2;

    // Front (Z+)
    addEdge(panelsX, -hW + (panelWidth/2), hD, panelWidth, 0, 0);
    // Back (Z-)
    addEdge(panelsX, hW - (panelWidth/2), -hD, -panelWidth, 0, Math.PI);
    // Right (X+)
    addEdge(panelsZ, hW, hD - (panelWidth/2), 0, -panelWidth, Math.PI / 2);
    // Left (X-)
    addEdge(panelsZ, -hW, -hD + (panelWidth/2), 0, panelWidth, -Math.PI / 2);

    return { glass: gMatrices, mullion: mMatrices };
  }, [width, depth]);

  useEffect(() => {
    if (glassRef.current) {
      matrices.glass.forEach((matrix, i) => {
        glassRef.current!.setMatrixAt(i, matrix);
      });
      glassRef.current.instanceMatrix.needsUpdate = true;
    }
    if (mullionRef.current) {
      matrices.mullion.forEach((matrix, i) => {
        mullionRef.current!.setMatrixAt(i, matrix);
      });
      mullionRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [matrices]);

  const isHovered = hoveredFloor === floorIndex;

  return (
    <group>
      {/* Glass Panels */}
      <instancedMesh ref={glassRef} args={[undefined, undefined, matrices.glass.length]} castShadow receiveShadow>
        <planeGeometry args={[1, 1]} />
        <meshPhysicalMaterial 
          color={isHovered ? "#60A5FA" : "#0F1115"}
          metalness={0.9}
          roughness={0.1}
          transmission={isPodium ? 0.3 : 0.9}
          ior={1.5}
          thickness={0.5}
          envMapIntensity={isHovered ? 3 : 2}
          clearcoat={1}
          emissive={isHovered ? "#1D4ED8" : "#000000"}
          emissiveIntensity={isHovered ? 0.5 : 0}
          side={THREE.DoubleSide}
        />
      </instancedMesh>

      {/* Aluminum Mullions */}
      <instancedMesh ref={mullionRef} args={[undefined, undefined, matrices.mullion.length]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#1E2235" metalness={0.8} roughness={0.4} />
      </instancedMesh>
    </group>
  );
}
