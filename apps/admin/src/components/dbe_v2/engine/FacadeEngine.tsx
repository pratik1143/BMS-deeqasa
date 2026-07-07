import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { useDBEV2Store } from "./BuildingHierarchyStore";

interface FacadeEngineProps {
  floorIndex: number;
  width: number;
  depth: number;
  height: number;
  isPodium?: boolean;
}

export default function FacadeEngine({ floorIndex, width, depth, height, isPodium }: FacadeEngineProps) {
  const glassRatio = useDBEV2Store(state => state.glassRatio);
  const facadeStyle = useDBEV2Store(state => state.facadeStyle);
  
  const glassRef = useRef<THREE.InstancedMesh>(null);
  const frameRef = useRef<THREE.InstancedMesh>(null);
  const concreteRef = useRef<THREE.InstancedMesh>(null);

  // We split the perimeter into a grid
  const panelWidth = 2.0;
  const panelsX = Math.floor(width / panelWidth);
  const panelsZ = Math.floor(depth / panelWidth);

  const matrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const gMatrices: THREE.Matrix4[] = [];
    const fMatrices: THREE.Matrix4[] = [];
    const cMatrices: THREE.Matrix4[] = [];
    
    const addEdge = (count: number, startX: number, startZ: number, stepX: number, stepZ: number, rotationY: number) => {
      for (let i = 0; i < count; i++) {
        const px = startX + (i * stepX);
        const pz = startZ + (i * stepZ);
        const py = height / 2;
        
        // Randomly decide if this panel is glass or concrete based on glassRatio
        // Or if it's a podium, maybe more concrete
        const isGlass = Math.random() < (isPodium ? 0.4 : glassRatio);
        
        dummy.position.set(px, py, pz);
        dummy.rotation.y = rotationY;
        dummy.updateMatrix();
        
        if (isGlass) {
          // Glass Pane
          dummy.scale.set(panelWidth - 0.2, height - 0.4, 0.1);
          gMatrices.push(dummy.matrix.clone());
          
          // Aluminum Frames (Top, Bottom, Left, Right)
          dummy.scale.set(panelWidth, 0.2, 0.2);
          dummy.position.set(px, 0.1, pz);
          dummy.updateMatrix();
          fMatrices.push(dummy.matrix.clone());
          
          dummy.position.set(px, height - 0.1, pz);
          dummy.updateMatrix();
          fMatrices.push(dummy.matrix.clone());
          
          dummy.scale.set(0.2, height, 0.2);
          dummy.position.set(px - (panelWidth/2) + 0.1, py, pz);
          dummy.updateMatrix();
          fMatrices.push(dummy.matrix.clone());
        } else {
          // Concrete Panel
          dummy.scale.set(panelWidth, height, 0.4);
          cMatrices.push(dummy.matrix.clone());
        }
      }
    };

    const hW = (panelsX * panelWidth) / 2;
    const hD = (panelsZ * panelWidth) / 2;

    addEdge(panelsX, -hW + (panelWidth/2), hD, panelWidth, 0, 0); // Front
    addEdge(panelsX, hW - (panelWidth/2), -hD, -panelWidth, 0, Math.PI); // Back
    addEdge(panelsZ, hW, hD - (panelWidth/2), 0, -panelWidth, Math.PI / 2); // Right
    addEdge(panelsZ, -hW, -hD + (panelWidth/2), 0, panelWidth, -Math.PI / 2); // Left

    return { glass: gMatrices, frames: fMatrices, concrete: cMatrices };
  }, [width, depth, height, glassRatio, isPodium]);

  useEffect(() => {
    if (glassRef.current) {
      matrices.glass.forEach((m, i) => glassRef.current!.setMatrixAt(i, m));
      glassRef.current.instanceMatrix.needsUpdate = true;
    }
    if (frameRef.current) {
      matrices.frames.forEach((m, i) => frameRef.current!.setMatrixAt(i, m));
      frameRef.current.instanceMatrix.needsUpdate = true;
    }
    if (concreteRef.current) {
      matrices.concrete.forEach((m, i) => concreteRef.current!.setMatrixAt(i, m));
      concreteRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [matrices]);

  return (
    <group>
      {/* High-fidelity Glass */}
      <instancedMesh ref={glassRef} args={[undefined, undefined, matrices.glass.length]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial 
          color="#0F1115"
          metalness={1}
          roughness={0.1}
          transmission={0.9}
          ior={1.52}
          thickness={0.5}
          envMapIntensity={2.0}
          clearcoat={1}
        />
      </instancedMesh>

      {/* Frames / Mullions */}
      <instancedMesh ref={frameRef} args={[undefined, undefined, matrices.frames.length]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={facadeStyle === 'corporate' ? "#2A2E35" : "#1A1A1A"} metalness={0.8} roughness={0.4} />
      </instancedMesh>

      {/* Concrete / Spandrels */}
      <instancedMesh ref={concreteRef} args={[undefined, undefined, matrices.concrete.length]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#333640" roughness={0.9} metalness={0.1} />
      </instancedMesh>
    </group>
  );
}
