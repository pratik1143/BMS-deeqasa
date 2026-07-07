"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { EffectComposer, Bloom, N8AO } from "@react-three/postprocessing";
import ProceduralTower from "./ProceduralTower";
import SiteGenerator from "./SiteGenerator";
import { useDBEStore } from "./BuildingHierarchyStore";
import { LayoutList, Maximize2, Download } from "lucide-react";

export default function DeeQasaBuildingEngine() {
  const explodedState = useDBEStore(state => state.explodedState);
  const setExplodedState = useDBEStore(state => state.setExplodedState);

  return (
    <div className="w-full h-full relative">
      <Canvas shadows camera={{ position: [50, 40, 50], fov: 45, near: 1, far: 1000 }}>
        {/* Environment & Lighting */}
        <color attach="background" args={['#05060A']} />
        <ambientLight intensity={0.2} />
        <directionalLight
          castShadow
          position={[100, 200, 50]}
          intensity={1.5}
          shadow-mapSize={[2048, 2048]}
          shadow-camera-near={10}
          shadow-camera-far={400}
          shadow-camera-left={-100}
          shadow-camera-right={100}
          shadow-camera-top={100}
          shadow-camera-bottom={-100}
        />
        <Environment preset="night" />

        {/* Scene Contents */}
        <SiteGenerator />
        <ProceduralTower />

        {/* Camera Controls */}
        <OrbitControls 
          makeDefault 
          enablePan={true} 
          enableZoom={true} 
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
        />

        {/* Post Processing Pipeline for ArchViz Look */}
        <EffectComposer disableNormalPass>
          <N8AO aoRadius={2} intensity={1} color="#000000" />
          <Bloom luminanceThreshold={0.5} mipmapBlur intensity={0.5} />
        </EffectComposer>
      </Canvas>

      {/* Floating DBE UI */}
      <div className="absolute top-6 left-6 pointer-events-none z-10 flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-white tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] flex items-center gap-2">
          DEEQASA <span className="font-light">DBE</span>
        </h1>
        <p className="text-blue-500 font-mono text-xs mt-1 uppercase tracking-wider">Procedural Generation Engine</p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10 bg-[#0C0E15]/80 backdrop-blur-md p-2 rounded-2xl border border-[#1E2235] shadow-2xl">
        <button 
          onClick={() => setExplodedState(explodedState === 0 ? 1 : 0)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${explodedState > 0 ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'bg-[#121520] text-gray-400 hover:text-white hover:bg-[#1E2235]'}`}
        >
          <LayoutList className="w-4 h-4" /> Explode View
        </button>
        <div className="w-[1px] h-6 bg-[#1E2235]"></div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#121520] hover:bg-[#1E2235] rounded-xl text-sm font-medium text-gray-400 hover:text-white transition-all">
          <Maximize2 className="w-4 h-4" /> Reset Camera
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#121520] hover:bg-[#1E2235] rounded-xl text-sm font-medium text-gray-400 hover:text-white transition-all">
          <Download className="w-4 h-4" /> Export GLB
        </button>
      </div>
    </div>
  );
}
