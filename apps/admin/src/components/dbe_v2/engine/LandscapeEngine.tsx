import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { ContactShadows } from "@react-three/drei";

export default function LandscapeEngine() {
  const treeRef = useRef<THREE.InstancedMesh>(null);
  
  // Procedural tree scatter
  const treeMatrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const matrices: THREE.Matrix4[] = [];
    
    // Scatter 100 trees around the edges
    for (let i = 0; i < 100; i++) {
      // Keep trees away from the center (where the building is)
      let x = (Math.random() - 0.5) * 150;
      let z = (Math.random() - 0.5) * 150;
      
      if (Math.abs(x) < 30 && Math.abs(z) < 30) {
        x += (Math.sign(x) || 1) * 30;
        z += (Math.sign(z) || 1) * 30;
      }
      
      dummy.position.set(x, 0, z);
      
      // Random scale and rotation for variety
      const scale = 0.5 + Math.random() * 1.5;
      dummy.scale.set(scale, scale * (1 + Math.random()), scale);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
    }
    return matrices;
  }, []);

  useEffect(() => {
    if (treeRef.current) {
      treeMatrices.forEach((m, i) => treeRef.current!.setMatrixAt(i, m));
      treeRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [treeMatrices]);

  return (
    <group>
      {/* Ground Plane */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[300, 300]} />
        <meshStandardMaterial color="#0A0C10" roughness={1} metalness={0} />
      </mesh>

      {/* Main Road Network */}
      <mesh position={[0, 0, 50]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[300, 20]} />
        <meshStandardMaterial color="#050608" roughness={0.9} />
      </mesh>

      {/* Sidewalks */}
      <mesh position={[0, 0.1, 38]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[300, 4]} />
        <meshStandardMaterial color="#1a1c23" roughness={0.8} />
      </mesh>

      {/* Instanced Trees */}
      <instancedMesh ref={treeRef} args={[undefined, undefined, treeMatrices.length]} castShadow receiveShadow>
        {/* Simple stylized tree geometry (cone + cylinder) can be done with a single geometry for now, or just a cone */}
        <coneGeometry args={[1, 4, 8]} />
        <meshStandardMaterial color="#064E3B" roughness={0.9} />
      </instancedMesh>

      {/* High-quality contact shadows */}
      <ContactShadows
        position={[0, 0.1, 0]}
        opacity={0.7}
        scale={200}
        blur={2}
        far={20}
        color="#000000"
      />
    </group>
  );
}
