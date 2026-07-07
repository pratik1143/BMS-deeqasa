"use client";

import { useState } from "react";
import { Search, Filter, MoreHorizontal, Download, FileSpreadsheet, AlertCircle, Clock, CheckCircle2, User } from "lucide-react";

// Mock data generator for Work Orders
const generateMockWorkOrders = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `WO-${20000 + i}`,
    title: i % 4 === 0 ? "HVAC Filter Replacement" : i % 4 === 1 ? "Elevator B Preventive Maintenance" : i % 4 === 2 ? "Chiller Leak Repair" : "Generator Load Testing",
    asset: i % 4 === 0 ? "AHU-1201" : i % 4 === 1 ? "ELV-02" : i % 4 === 2 ? "CHL-01" : "GEN-04",
    priority: i % 10 === 0 ? "CRITICAL" : i % 5 === 0 ? "HIGH" : i % 3 === 0 ? "LOW" : "MEDIUM",
    status: i % 8 === 0 ? "IN_PROGRESS" : i % 6 === 0 ? "WAITING_VENDOR" : i % 4 === 0 ? "CLOSED" : "PENDING_APPROVAL",
    assignee: i % 2 === 0 ? "John Doe" : "Sarah Smith (Vendor)",
    slaMinsLeft: i % 10 === 0 ? -45 : i % 5 === 0 ? 120 : 1440,
  }));
};

const mockWorkOrders = generateMockWorkOrders(100);

export default function WorkOrderTableEngine({ onRowClick }: { onRowClick?: (wo: any) => void }) {
  const [searchTerm, setSearchTerm] = useState("");

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case "CRITICAL": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
      case "HIGH": return "text-orange-500 bg-orange-500/10 border-orange-500/20";
      case "MEDIUM": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      default: return "text-blue-500 bg-blue-500/10 border-blue-500/20";
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "IN_PROGRESS": return "text-blue-500";
      case "WAITING_VENDOR": return "text-purple-500";
      case "CLOSED": return "text-gray-500";
      case "PENDING_APPROVAL": return "text-amber-500";
      default: return "text-gray-400";
    }
  };

  const formatSLA = (mins: number) => {
    if (mins < 0) return <span className="text-rose-500 font-bold flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {-mins}m Overdue</span>;
    if (mins < 60) return <span className="text-orange-500 flex items-center gap-1"><Clock className="w-3 h-3"/> {mins}m Left</span>;
    return <span className="text-emerald-500 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> {Math.floor(mins/60)}h {mins%60}m</span>;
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
              placeholder="Search Work Orders..." 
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
          <button className="h-9 px-4 bg-[#121520] border border-[#1E2235] hover:bg-[#1E2235] rounded-lg text-sm text-gray-300 flex items-center gap-2 transition-colors">
            <FileSpreadsheet className="w-4 h-4" /> Import CSV
          </button>
        </div>
      </div>

      {/* Virtualized Table Container */}
      <div className="flex-1 overflow-auto custom-scrollbar relative">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-[#0C0E15] z-10 shadow-md">
            <tr>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">WO Number</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Title</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Asset / Target</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Priority</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Status</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Assignee</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">SLA Status</th>
              <th className="h-10 px-6 text-[11px] font-semibold text-gray-500 uppercase tracking-wider border-b border-[#1E2235]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockWorkOrders.map((wo) => (
              <tr 
                key={wo.id} 
                className="group border-b border-[#1E2235]/50 hover:bg-[#121520] transition-colors cursor-pointer"
                onClick={() => onRowClick && onRowClick(wo)}
              >
                <td className="h-14 px-6 text-sm font-mono text-gray-400">{wo.id}</td>
                <td className="h-14 px-6">
                  <span className="text-sm text-gray-200 font-medium group-hover:text-blue-400 transition-colors">{wo.title}</span>
                </td>
                <td className="h-14 px-6 text-sm text-gray-400 font-mono">{wo.asset}</td>
                <td className="h-14 px-6">
                  <div className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider border ${getPriorityColor(wo.priority)}`}>
                    {wo.priority}
                  </div>
                </td>
                <td className="h-14 px-6">
                  <div className={`flex items-center gap-2 text-sm ${getStatusColor(wo.status)}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {wo.status.replace('_', ' ')}
                  </div>
                </td>
                <td className="h-14 px-6">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#1E2235] flex items-center justify-center text-gray-400">
                      <User className="w-3 h-3" />
                    </div>
                    <span className="text-sm text-gray-400">{wo.assignee}</span>
                  </div>
                </td>
                <td className="h-14 px-6 text-sm">
                  {formatSLA(wo.slaMinsLeft)}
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
        <span className="text-xs text-gray-500">Showing 1 to 100 of 8,234 open work orders</span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 bg-[#121520] border border-[#1E2235] rounded text-xs text-gray-400 hover:text-white">Previous</button>
          <button className="px-3 py-1 bg-[#121520] border border-[#1E2235] rounded text-xs text-gray-400 hover:text-white">Next</button>
        </div>
      </div>
    </div>
  );
}
