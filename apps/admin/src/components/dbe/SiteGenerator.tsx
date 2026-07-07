import * as THREE from "three";
import { ContactShadows } from "@react-three/drei";

export default function SiteGenerator() {
  return (
    <group>
      {/* Ground Plane */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#0A0C10" roughness={1} metalness={0} />
      </mesh>

      {/* Main Road */}
      <mesh position={[0, 0, 40]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 16]} />
        <meshStandardMaterial color="#050608" roughness={0.9} />
      </mesh>

      {/* Sidewalk */}
      <mesh position={[0, 0.1, 31]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 4]} />
        <meshStandardMaterial color="#1a1c23" roughness={0.8} />
      </mesh>

      {/* High-quality contact shadows */}
      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.8}
        scale={100}
        blur={2}
        far={10}
        color="#000000"
      />
    </group>
  );
}
