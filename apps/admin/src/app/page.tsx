"use client";

import { motion } from "framer-motion";
import { 
  CloudSun, 
  CheckCircle2, 
  Circle,
  FileText,
  Music,
  Calendar,
  Camera,
  MessageSquare,
  ChevronRight,
  Play,
  Folder
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="w-full max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 pb-20">
      
      {/* COLUMN 1 & 2 (Left Side) */}
      <div className="md:col-span-8 flex flex-col gap-6">
        
        {/* ROW 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Welcome Card */}
          <div className="dql-card p-6 flex flex-col justify-between h-[220px]">
            <div>
              <p className="text-gray-400 text-sm mb-1">Good Evening,</p>
              <h2 className="text-3xl font-bold text-white mb-2">Administrator</h2>
              <p className="text-gray-400 text-sm">All building systems are stable.</p>
            </div>
            {/* Glowing Line Chart Mockup */}
            <div className="w-full h-16 mt-4 relative">
              <svg viewBox="0 0 200 50" className="w-full h-full drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">
                <path d="M0 40 Q 20 40, 40 30 T 80 35 T 120 15 T 160 20 T 200 5" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
                {/* Nodes */}
                <circle cx="40" cy="30" r="3" fill="#60A5FA" className="drop-shadow-[0_0_5px_#60A5FA]" />
                <circle cx="80" cy="35" r="3" fill="#60A5FA" className="drop-shadow-[0_0_5px_#60A5FA]" />
                <circle cx="120" cy="15" r="3" fill="#60A5FA" className="drop-shadow-[0_0_5px_#60A5FA]" />
                <circle cx="160" cy="20" r="3" fill="#60A5FA" className="drop-shadow-[0_0_5px_#60A5FA]" />
              </svg>
            </div>
          </div>

          {/* Weather Card */}
          <div className="dql-card p-6 flex flex-col justify-between h-[220px]">
            <div>
              <p className="text-white font-bold text-sm">May 24, 2026</p>
              <p className="text-gray-400 text-sm">Saturday</p>
            </div>
            <div className="flex items-center gap-4">
              <CloudSun className="w-12 h-12 text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
              <div>
                <h1 className="text-4xl font-bold text-white">27°</h1>
                <p className="text-gray-400 text-sm">Cloudy</p>
              </div>
            </div>
            <div className="flex gap-4 text-xs font-bold text-gray-400">
              <span>H: 31°</span>
              <span>L: 21°</span>
            </div>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Efficiency Card */}
          <div className="dql-card p-6 h-[220px] flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-white text-sm">HVAC Efficiency</h3>
              <span className="text-xs text-gray-400 bg-[#1E2235] px-2 py-1 rounded">Today v</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <div>
                <h1 className="text-5xl font-bold text-white mb-1">78<span className="text-2xl text-gray-400">%</span></h1>
                <p className="text-gray-400 text-sm">Optimal Range!</p>
              </div>
              {/* Ring Chart */}
              <div className="w-24 h-24 rounded-full border-[6px] border-[#1E2235] border-t-purple-500 border-r-blue-500 drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]"></div>
            </div>
            <div className="flex gap-8 mt-2">
              <div>
                <p className="text-xs text-gray-500">Chillers Active</p>
                <p className="text-white font-bold text-lg">14</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Units</p>
                <p className="text-white font-bold text-lg">18</p>
              </div>
            </div>
          </div>

          {/* Focus Timer / Security Patrol */}
          <div className="dql-card p-6 h-[220px] flex flex-col items-center justify-center relative">
            <h3 className="absolute top-6 left-6 font-bold text-white text-sm">Security Patrol</h3>
            <div className="w-32 h-32 rounded-full border-[4px] border-[#1E2235] border-t-orange-500 border-r-purple-500 flex flex-col items-center justify-center drop-shadow-[0_0_15px_rgba(249,115,22,0.4)] mt-4">
              <h2 className="text-2xl font-bold text-white">25:00</h2>
              <p className="text-[10px] text-gray-400">Zone Alpha</p>
            </div>
            <button className="mt-4 bg-[#1E2235] hover:bg-[#2A2E45] transition-colors text-white text-xs font-bold py-1.5 px-4 rounded-full flex items-center gap-2">
              <Play className="w-3 h-3 fill-blue-500 text-blue-500" /> Start
            </button>
          </div>
        </div>

        {/* ROW 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Work Orders List */}
          <div className="dql-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-white text-sm">Work Orders</h3>
              <span className="text-gray-400">+</span>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 fill-blue-500/20" />
                  <span className="text-sm text-gray-300">HVAC Filter Check</span>
                </div>
                <span className="text-xs text-gray-500">Completed</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 fill-blue-500/20" />
                  <span className="text-sm text-gray-300">Generator Test</span>
                </div>
                <span className="text-xs text-gray-500">Completed</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Circle className="w-5 h-5 text-gray-600" />
                  <span className="text-sm text-gray-300">Elevator B Service</span>
                </div>
                <span className="text-xs text-orange-400 font-medium">In Progress</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Circle className="w-5 h-5 text-gray-600" />
                  <span className="text-sm text-gray-300">Lobby Lighting Fix</span>
                </div>
                <span className="text-xs text-gray-500">Pending</span>
              </div>
            </div>
          </div>

          {/* Grid Frequency / Sine Wave */}
          <div className="dql-card p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-white text-sm mb-1">Grid Frequency</h3>
              <p className="text-sm text-blue-400">Stable</p>
            </div>
            <div className="w-full h-16 relative flex items-center">
              <svg viewBox="0 0 200 40" className="w-full drop-shadow-[0_0_12px_rgba(59,130,246,1)]">
                <path d="M0 20 Q 25 5, 50 20 T 100 20 T 150 20 T 200 20" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-400">Fluctuations</p>
              <p className="text-xs text-emerald-500 font-bold">Low</p>
            </div>
          </div>
        </div>
      </div>

      {/* COLUMN 3 (Right Side) */}
      <div className="md:col-span-4 flex flex-col gap-6">
        
        {/* Weekly Activity Chart */}
        <div className="dql-card p-6 h-[220px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-white text-sm">Weekly Activity</h3>
            <span className="text-xs text-gray-400 bg-[#1E2235] px-2 py-1 rounded">This Week v</span>
          </div>
          <div className="flex items-end justify-between h-24 mt-4 gap-2">
            {[40, 50, 30, 60, 80, 100, 60].map((h, i) => (
              <div key={i} className="w-full flex flex-col items-center gap-2 group">
                <div className="w-2 md:w-3 bg-[#1E2235] rounded-full h-full relative flex items-end">
                  <div 
                    className="w-full bg-blue-500 rounded-full drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-all group-hover:bg-blue-400" 
                    style={{ height: `${h}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-gray-500 uppercase">
                  {['M','T','W','T','F','S','S'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Shortcuts Grid */}
        <div className="dql-card p-6">
          <h3 className="font-bold text-white text-sm mb-6">Shortcuts</h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: FileText, label: "Notes" },
              { icon: Folder, label: "Files" },
              { icon: Music, label: "Alarms" },
              { icon: Calendar, label: "Schedule" },
              { icon: Camera, label: "CCTV" },
              { icon: MessageSquare, label: "Comms" },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
                <div className="w-12 h-12 bg-[#1A1E2D] rounded-2xl flex items-center justify-center group-hover:bg-[#23283A] transition-colors border border-[#2A2F45]">
                  <s.icon className="w-5 h-5 text-gray-300 group-hover:text-white" />
                </div>
                <span className="text-[10px] text-gray-400 group-hover:text-gray-300">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System Status Gauge */}
        <div className="dql-card p-6 flex-1 flex flex-col">
          <h3 className="font-bold text-white text-sm mb-4">System Status</h3>
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full border-[6px] border-[#1E2235] border-t-blue-500 border-r-blue-500 flex flex-col items-center justify-center drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <h2 className="text-xl font-bold text-white">92%</h2>
              <p className="text-[9px] text-blue-400">Optimal</p>
            </div>
          </div>
          
          <div className="space-y-4 mt-auto">
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-gray-400">Storage</span>
                <span className="text-white">78%</span>
              </div>
              <div className="w-full bg-[#1E2235] h-1.5 rounded-full overflow-hidden">
                <div className="w-[78%] h-full bg-blue-500 drop-shadow-[0_0_5px_rgba(59,130,246,1)]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-gray-400">Battery</span>
                <span className="text-white">82%</span>
              </div>
              <div className="w-full bg-[#1E2235] h-1.5 rounded-full overflow-hidden">
                <div className="w-[82%] h-full bg-blue-500 drop-shadow-[0_0_5px_rgba(59,130,246,1)]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-gray-400">Network</span>
                <span className="text-white">94%</span>
              </div>
              <div className="w-full bg-[#1E2235] h-1.5 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-blue-500 drop-shadow-[0_0_5px_rgba(59,130,246,1)]"></div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
