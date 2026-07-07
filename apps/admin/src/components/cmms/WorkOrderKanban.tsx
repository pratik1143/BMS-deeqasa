"use client";

import { useState } from "react";
import { Plus, MoreHorizontal, Clock, CheckCircle2, AlertCircle, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const initialColumns = [
  { id: "draft", title: "DRAFT / NEW", count: 12 },
  { id: "pending", title: "PENDING APPROVAL", count: 5 },
  { id: "assigned", title: "ASSIGNED (UPCOMING)", count: 24 },
  { id: "in_progress", title: "IN PROGRESS", count: 8 },
  { id: "waiting", title: "WAITING (VENDOR/PARTS)", count: 3 },
  { id: "completed", title: "COMPLETED (AWAITING QA)", count: 15 },
];

const mockKanbanCards = [
  { id: "WO-20104", title: "HVAC Filter Replacement", asset: "AHU-1201", priority: "MEDIUM", column: "in_progress", comments: 2, isOverdue: false },
  { id: "WO-20105", title: "Chiller Leak Repair", asset: "CHL-01", priority: "CRITICAL", column: "in_progress", comments: 8, isOverdue: true },
  { id: "WO-20106", title: "Elevator B Preventive Maintenance", asset: "ELV-02", priority: "HIGH", column: "assigned", comments: 0, isOverdue: false },
  { id: "WO-20107", title: "Generator Load Testing", asset: "GEN-04", priority: "PLANNED", column: "pending", comments: 1, isOverdue: false },
  { id: "WO-20108", title: "Lobby Lighting Fix", asset: "LIG-001", priority: "LOW", column: "draft", comments: 0, isOverdue: false },
];

export default function WorkOrderKanban({ onCardClick }: { onCardClick?: (wo: any) => void }) {
  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case "CRITICAL": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
      case "HIGH": return "text-orange-500 bg-orange-500/10 border-orange-500/20";
      case "MEDIUM": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      default: return "text-blue-500 bg-blue-500/10 border-blue-500/20";
    }
  };

  return (
    <div className="w-full h-full flex gap-4 overflow-x-auto p-6 bg-[#080A10] custom-scrollbar">
      {initialColumns.map((col) => (
        <div key={col.id} className="flex-shrink-0 w-[320px] flex flex-col h-full bg-[#0C0E15] rounded-xl border border-[#1E2235]">
          
          {/* Column Header */}
          <div className="h-14 px-4 flex items-center justify-between border-b border-[#1E2235]">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold text-gray-300 tracking-wider">{col.title}</h3>
              <span className="bg-[#121520] text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#1E2235]">{col.count}</span>
            </div>
            <button className="text-gray-500 hover:text-white transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Kanban Cards Container */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
            {mockKanbanCards.filter(card => card.column === col.id).map(card => (
              <motion.div 
                layoutId={card.id}
                key={card.id} 
                onClick={() => onCardClick && onCardClick(card)}
                className="bg-[#121520] border border-[#1E2235] hover:border-blue-500/50 rounded-lg p-4 cursor-grab active:cursor-grabbing transition-colors group"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider border ${getPriorityColor(card.priority)}`}>
                    {card.priority}
                  </div>
                  <button className="text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                
                <h4 className="text-sm font-semibold text-gray-200 mb-1">{card.title}</h4>
                <p className="text-xs font-mono text-gray-500 mb-4">{card.asset} • {card.id}</p>
                
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-blue-900 border-2 border-[#121520]"></div>
                      <div className="w-6 h-6 rounded-full bg-purple-900 border-2 border-[#121520]"></div>
                    </div>
                    {card.comments > 0 && (
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MessageSquare className="w-3 h-3" /> {card.comments}
                      </div>
                    )}
                  </div>
                  
                  {card.isOverdue ? (
                    <div className="flex items-center gap-1 text-xs text-rose-500 font-bold bg-rose-500/10 px-1.5 py-0.5 rounded">
                      <AlertCircle className="w-3 h-3" /> SLA Breach
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" /> 2h left
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
