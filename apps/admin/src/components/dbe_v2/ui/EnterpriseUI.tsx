"use client";

import { motion } from "framer-motion";
import { 
  Box, Layers, Compass, Sun, Moon, CloudRain, 
  Settings, Maximize, Crosshair, Download, Upload,
  MousePointer2, Eye, Ruler, Camera
} from "lucide-react";
import { useState } from "react";

export default function EnterpriseUI() {
  const [activeTool, setActiveTool] = useState('select');
  const [envMode, setEnvMode] = useState('day');
  
  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between overflow-hidden">
      
      {/* Top Header */}
      <div className="h-14 bg-gradient-to-b from-[#05060A]/90 to-transparent flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)]">
            <Box className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold tracking-widest text-sm flex items-center gap-2">
              DEEQASA <span className="font-light text-blue-400">ENGINE</span>
            </h1>
            <p className="text-[10px] text-gray-400 font-mono">PROCEDURAL V2 • HYBRID CORE</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="flex bg-[#121520]/80 backdrop-blur border border-[#1E2235] rounded-lg p-1">
            <button onClick={() => setEnvMode('day')} className={`p-1.5 rounded ${envMode === 'day' ? 'bg-amber-500/20 text-amber-500' : 'text-gray-500 hover:text-white'}`}><Sun className="w-4 h-4" /></button>
            <button onClick={() => setEnvMode('night')} className={`p-1.5 rounded ${envMode === 'night' ? 'bg-blue-500/20 text-blue-500' : 'text-gray-500 hover:text-white'}`}><Moon className="w-4 h-4" /></button>
            <button onClick={() => setEnvMode('rain')} className={`p-1.5 rounded ${envMode === 'rain' ? 'bg-cyan-500/20 text-cyan-500' : 'text-gray-500 hover:text-white'}`}><CloudRain className="w-4 h-4" /></button>
          </div>
          <button className="h-8 px-3 bg-[#121520]/80 backdrop-blur hover:bg-[#1E2235] border border-[#1E2235] text-gray-300 text-xs font-bold rounded-lg flex items-center gap-2 transition-colors">
            <Upload className="w-3 h-3" /> Import
          </button>
          <button className="h-8 px-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center gap-2 shadow-[0_0_10px_rgba(37,99,235,0.4)] transition-colors">
            <Download className="w-3 h-3" /> Export GLB
          </button>
        </div>
      </div>

      {/* Floating Left Toolbar */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 pointer-events-auto">
        <div className="bg-[#121520]/80 backdrop-blur border border-[#1E2235] rounded-xl p-1.5 flex flex-col gap-1 shadow-2xl">
          <ToolButton icon={<MousePointer2 />} active={activeTool === 'select'} onClick={() => setActiveTool('select')} label="Select" />
          <ToolButton icon={<Eye />} active={activeTool === 'orbit'} onClick={() => setActiveTool('orbit')} label="Orbit" />
          <ToolButton icon={<Crosshair />} active={activeTool === 'focus'} onClick={() => setActiveTool('focus')} label="Focus Object" />
          <div className="h-[1px] w-full bg-[#1E2235] my-1"></div>
          <ToolButton icon={<Ruler />} active={activeTool === 'measure'} onClick={() => setActiveTool('measure')} label="Measure" />
          <ToolButton icon={<Camera />} active={activeTool === 'screenshot'} onClick={() => setActiveTool('screenshot')} label="Screenshot" />
          <ToolButton icon={<Layers />} active={activeTool === 'layers'} onClick={() => setActiveTool('layers')} label="Layer Manager" />
        </div>
        
        <button className="w-10 h-10 bg-[#121520]/80 backdrop-blur hover:bg-[#1E2235] border border-[#1E2235] text-gray-400 hover:text-white rounded-xl flex items-center justify-center transition-colors shadow-2xl">
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Right Panel / Properties (Placeholder for later) */}
      <div className="absolute right-6 top-20 bottom-20 w-[300px] bg-[#0C0E15]/90 backdrop-blur-xl border border-[#1E2235] rounded-xl shadow-2xl pointer-events-auto hidden md:flex flex-col overflow-hidden">
        <div className="h-10 border-b border-[#1E2235] flex items-center px-4 bg-[#121520]">
          <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Metadata Explorer</span>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center justify-center text-center">
          <Box className="w-12 h-12 text-[#1E2235] mb-4" />
          <p className="text-sm text-gray-500">Select a building element to view its metadata, BIM properties, and live sensors.</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="h-10 bg-gradient-to-t from-[#05060A]/90 to-transparent flex items-center justify-between px-6 pointer-events-auto">
        <div className="text-[10px] text-gray-500 font-mono flex items-center gap-4">
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> ENGINE 60FPS</span>
          <span>POLY: 42.1K</span>
          <span>DRAW CALLS: 18</span>
        </div>
        <button className="text-gray-500 hover:text-white transition-colors">
          <Maximize className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ToolButton({ icon, active, onClick, label }: { icon: React.ReactNode, active: boolean, onClick: () => void, label: string }) {
  return (
    <button 
      onClick={onClick}
      title={label}
      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${active ? 'bg-blue-600 text-white shadow-inner' : 'text-gray-400 hover:bg-[#1E2235] hover:text-white'}`}
    >
      <div className="scale-75">{icon}</div>
    </button>
  );
}
