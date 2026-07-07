"use client";

import { useState } from "react";
import { Search, Filter, MoreHorizontal, Download, FileSpreadsheet, Activity, ShieldCheck, Settings } from "lucide-react";

// Mock data generator for assets
const generateMockAssets = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `AST-${10000 + i}`,
    name: i % 3 === 0 ? `AHU Unit ${i}` : i % 3 === 1 ? `Transformer TR-${i}` : `Water Pump ${i}`,
    category: i % 3 === 0 ? "HVAC" : i % 3 === 1 ? "Electrical" : "Plumbing",
    location: `Tower A - Floor ${Math.floor(Math.random() * 12) + 1}`,
    health: i % 10 === 0 ? "Critical" : i % 5 === 0 ? "Warning" : "Excellent",
    status: i % 8 === 0 ? "Maintenance" : "Running",
    vendor: "Siemens AG",
    lastServiced: "2026-06-15",
  }));
};

const mockAssets = generateMockAssets(100);

export default function AssetTableEngine({ onRowClick }: { onRowClick?: (asset: any) => void }) {
  const [searchTerm, setSearchTerm] = useState("");

  const getHealthColor = (health: string) => {
    switch(health) {
      case "Excellent": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
      case "Warning": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      case "Critical": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
      default: return "text-gray-400 bg-gray-500/10 border-gray-500/20";
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "Running": return "text-blue-500";
      case "Maintenance": return "text-amber-500";
      default: return "text-gray-400";
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#080A10]">
      
      {/* Table Toolbar */}
      <div className="h-16 px-6 border-b border-[#1E2235] flex items-center justify-between shrink-0 bg-[#0C0E15]">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search assets, serials, QR..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-[300px] h-9 bg-[#121520] border border-[#1E2235] rounded-lg pl-9 pr-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <button className="h-9 px-4 bg-[#121520] border border-[#1E2235] hover:bg-[#1E2235] rounded-lg text-sm text-gray-300 flex items-center gap-2 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="h-9 px-4 bg-[#121520] border border-[#1E2235] hover:bg-[#1E2235] rounded-lg text-sm text-gray-300 flex items-center gap-2 transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="h-9 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(37,99,235,0.3)]">
            <FileSpreadsheet className="w-4 h-4" /> Bulk Import
          </button>
        </div>
      </div>

      {/* Virtualized Table Container */}
      <div className="flex-1 overflow-auto custom-scrollbar relative">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-[#0C0E15] z-10 shadow-md">
            <tr>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Asset ID</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Name</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Category</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Location</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Health</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Status</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockAssets.map((asset) => (
              <tr 
                key={asset.id} 
                className="group border-b border-[#1E2235]/50 hover:bg-[#121520] transition-colors cursor-pointer"
                onClick={() => onRowClick && onRowClick(asset)}
              >
                <td className="h-14 px-6 text-sm font-mono text-gray-400">{asset.id}</td>
                <td className="h-14 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#1A1D2D] border border-[#2A2F45] flex items-center justify-center">
                      <Settings className="w-4 h-4 text-blue-400" />
                    </div>
                    <span className="text-sm text-gray-200 font-medium group-hover:text-blue-400 transition-colors">{asset.name}</span>
                  </div>
                </td>
                <td className="h-14 px-6 text-sm text-gray-400">{asset.category}</td>
                <td className="h-14 px-6 text-sm text-gray-400">{asset.location}</td>
                <td className="h-14 px-6">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getHealthColor(asset.health)}`}>
                    <Activity className="w-3 h-3" />
                    {asset.health}
                  </div>
                </td>
                <td className="h-14 px-6">
                  <div className={`flex items-center gap-2 text-sm ${getStatusColor(asset.status)}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {asset.status}
                  </div>
                </td>
                <td className="h-14 px-6">
                  <button className="p-1.5 rounded text-gray-500 hover:text-white hover:bg-[#2A2F45] opacity-0 group-hover:opacity-100 transition-all">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Footer / Pagination */}
      <div className="h-12 px-6 border-t border-[#1E2235] bg-[#0C0E15] flex items-center justify-between shrink-0">
        <span className="text-xs text-gray-500">Showing 1 to 100 of 124,592 entries</span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 bg-[#121520] border border-[#1E2235] rounded text-xs text-gray-400 hover:text-white">Previous</button>
          <button className="px-3 py-1 bg-[#121520] border border-[#1E2235] rounded text-xs text-gray-400 hover:text-white">Next</button>
        </div>
      </div>
    </div>
  );
}
