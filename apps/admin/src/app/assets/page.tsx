"use client";

import { useState } from "react";
import AssetExplorerTree from "../../components/assets/AssetExplorerTree";
import AssetTableEngine from "../../components/assets/AssetTableEngine";
import AssetProfileDrawer from "../../components/assets/AssetProfileDrawer";
import { Plus } from "lucide-react";

export default function AssetWorkspace() {
  const [selectedAsset, setSelectedAsset] = useState<any>(null);

  return (
    <div className="w-full h-[calc(100vh-64px)] overflow-hidden flex bg-[#080A10]">
      {/* Explorer Sidebar */}
      <div className="w-[300px] h-full border-r border-[#1E2235] shrink-0">
        <AssetExplorerTree />
      </div>

      {/* Main Table Engine Workspace */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        <div className="h-14 px-6 border-b border-[#1E2235] flex items-center justify-between bg-[#0C0E15]">
          <div>
            <h1 className="text-lg font-semibold text-white">Digital Infrastructure Registry</h1>
            <p className="text-xs text-gray-500">Enterprise Asset Management System (EAMS)</p>
          </div>
          <button className="h-9 px-4 bg-gradient-to-tr from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <Plus className="w-4 h-4" /> Add Asset
          </button>
        </div>
        
        <div className="flex-1 overflow-hidden">
          <AssetTableEngine onRowClick={setSelectedAsset} />
        </div>
      </div>

      {/* Profile Drawer */}
      <AssetProfileDrawer 
        isOpen={!!selectedAsset} 
        onClose={() => setSelectedAsset(null)} 
        asset={selectedAsset} 
      />
    </div>
  );
}
