"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, GizmoHelper, GizmoViewport } from "@react-three/drei";
import { EffectComposer, Bloom, N8AO } from "@react-three/postprocessing";
import { useDBEV2Store } from "./BuildingHierarchyStore";
import EnterpriseUI from "../ui/EnterpriseUI";
import LandscapeEngine from "./LandscapeEngine";
import ModelManager from "./ModelManager";

export default function DeeQasaEngine() {
  const envMode = useDBEV2Store(state => state.envMode);

  return (
    <div className="w-full h-full relative bg-[#05060A]">
      <Canvas shadows camera={{ position: [80, 60, 80], fov: 45, near: 1, far: 2000 }}>
        {/* Dynamic Lighting & Environment */}
        <color attach="background" args={[envMode === 'day' ? '#e0e7ff' : '#05060A']} />
        
        {envMode === 'day' ? (
          <>
            <ambientLight intensity={0.5} />
            <directionalLight
              castShadow
              position={[100, 200, 100]}
              intensity={2.5}
              shadow-mapSize={[4096, 4096]}
              shadow-camera-near={10}
              shadow-camera-far={600}
              shadow-camera-left={-200}
              shadow-camera-right={200}
              shadow-camera-top={200}
              shadow-camera-bottom={-200}
              shadow-bias={-0.001}
            />
            <Environment preset="city" />
          </>
        ) : (
          <>
            <ambientLight intensity={0.1} />
            <directionalLight
              castShadow
              position={[50, 100, 50]}
              intensity={0.5}
              color="#3B82F6"
              shadow-mapSize={[2048, 2048]}
              shadow-bias={-0.001}
            />
            <Environment preset="night" />
          </>
        )}

        {/* Core Architecture */}
        <LandscapeEngine />
        <ModelManager />

        {/* View Controls & Gizmo */}
        <OrbitControls 
          makeDefault 
          enableDamping 
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 - 0.05}
          minDistance={10}
          maxDistance={500}
        />
        
        <GizmoHelper alignment="top-right" margin={[80, 80]}>
          <GizmoViewport axisColors={['#ef4444', '#22c55e', '#3b82f6']} labelColor="white" />
        </GizmoHelper>

        {/* Post Processing for ArchViz Quality */}
        <EffectComposer disableNormalPass>
          <N8AO aoRadius={4} intensity={2} color="#000000" />
          <Bloom luminanceThreshold={0.7} mipmapBlur intensity={envMode === 'day' ? 0.2 : 1.0} />
        </EffectComposer>
      </Canvas>

      {/* HTML Overlay UI */}
      <EnterpriseUI />
    </div>
  );
}
