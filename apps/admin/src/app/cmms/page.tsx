"use client";

import { useState } from "react";
import { Plus, LayoutGrid, Calendar as CalendarIcon, List } from "lucide-react";
import WorkOrderTableEngine from "../../components/cmms/WorkOrderTableEngine";
import WorkOrderKanban from "../../components/cmms/WorkOrderKanban";
import MaintenanceCalendar from "../../components/cmms/MaintenanceCalendar";
import WorkOrderDrawer from "../../components/cmms/WorkOrderDrawer";

type ViewMode = 'table' | 'kanban' | 'calendar';

export default function CMMSWorkspace() {
  const [viewMode, setViewMode] = useState<ViewMode>('kanban');
  const [selectedWO, setSelectedWO] = useState<any>(null);

  return (
    <div className="w-full h-[calc(100vh-64px)] overflow-hidden flex flex-col bg-[#080A10]">
      
      {/* Top Navigation Bar */}
      <div className="h-14 px-6 border-b border-[#1E2235] flex items-center justify-between bg-[#0C0E15] shrink-0">
        <div>
          <h1 className="text-lg font-semibold text-white">Maintenance Command Center</h1>
          <p className="text-xs text-gray-500">Computerized Maintenance Management System (CMMS)</p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* View Toggle */}
          <div className="flex bg-[#121520] border border-[#1E2235] rounded-lg p-1">
            <button 
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 text-sm font-medium rounded flex items-center gap-2 transition-all ${viewMode === 'table' ? 'bg-[#1E2235] text-white shadow' : 'text-gray-500 hover:text-white'}`}
            >
              <List className="w-4 h-4" /> List
            </button>
            <button 
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 text-sm font-medium rounded flex items-center gap-2 transition-all ${viewMode === 'kanban' ? 'bg-[#1E2235] text-white shadow' : 'text-gray-500 hover:text-white'}`}
            >
              <LayoutGrid className="w-4 h-4" /> Kanban
            </button>
            <button 
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1.5 text-sm font-medium rounded flex items-center gap-2 transition-all ${viewMode === 'calendar' ? 'bg-[#1E2235] text-white shadow' : 'text-gray-500 hover:text-white'}`}
            >
              <CalendarIcon className="w-4 h-4" /> Planner
            </button>
          </div>

          {/* Action Button */}
          <button className="h-9 px-4 bg-gradient-to-tr from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <Plus className="w-4 h-4" /> Create Work Order
          </button>
        </div>
      </div>
      
      {/* Main Workspace Area */}
      <div className="flex-1 overflow-hidden relative">
        {viewMode === 'table' && <WorkOrderTableEngine onRowClick={setSelectedWO} />}
        {viewMode === 'kanban' && <WorkOrderKanban onCardClick={setSelectedWO} />}
        {viewMode === 'calendar' && <MaintenanceCalendar />}
      </div>

      {/* Global Drawer */}
      <WorkOrderDrawer 
        isOpen={!!selectedWO} 
        onClose={() => setSelectedWO(null)} 
        workOrder={selectedWO} 
      />
    </div>
  );
}
