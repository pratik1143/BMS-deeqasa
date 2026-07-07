"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Settings, Wrench } from "lucide-react";

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Mock calendar logic
const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

export default function MaintenanceCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1)); // May 2026

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  
  const blanks = Array.from({ length: firstDay });
  const days = Array.from({ length: daysInMonth }).map((_, i) => i + 1);

  // Mock scheduled tasks for visual flair
  const hasTask = (day: number) => [5, 12, 14, 18, 22, 25, 28].includes(day);
  const hasCriticalTask = (day: number) => [12, 28].includes(day);

  return (
    <div className="w-full h-full flex flex-col bg-[#080A10] p-6">
      
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <CalendarIcon className="w-6 h-6 text-blue-500" />
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h2>
          <p className="text-sm text-gray-500 mt-1">Preventive Maintenance Schedule & Active SLAs</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-[#121520] border border-[#1E2235] rounded-lg p-1">
            <button className="px-4 py-1.5 text-sm font-medium text-white bg-[#1E2235] rounded shadow">Month</button>
            <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-white transition-colors">Week</button>
            <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-white transition-colors">Timeline</button>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
              className="p-2 bg-[#121520] border border-[#1E2235] hover:bg-[#1E2235] rounded-lg text-gray-400 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
              className="p-2 bg-[#121520] border border-[#1E2235] hover:bg-[#1E2235] rounded-lg text-gray-400 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Custom Grid Calendar */}
      <div className="flex-1 flex flex-col bg-[#0C0E15] border border-[#1E2235] rounded-xl overflow-hidden shadow-2xl">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-[#1E2235] bg-[#121520]/50 shrink-0">
          {daysOfWeek.map(day => (
            <div key={day} className="py-3 text-center text-[11px] font-bold tracking-widest text-gray-500 uppercase border-r border-[#1E2235] last:border-0">
              {day}
            </div>
          ))}
        </div>
        
        {/* Days Grid */}
        <div className="flex-1 grid grid-cols-7 grid-rows-5">
          {blanks.map((_, i) => (
            <div key={`blank-${i}`} className="border-r border-b border-[#1E2235] bg-[#0A0C13]"></div>
          ))}
          {days.map(day => {
            const isToday = day === 24; // Mock today
            return (
              <div key={day} className={`border-r border-b border-[#1E2235] p-2 flex flex-col gap-1 transition-colors hover:bg-[#121520] cursor-pointer ${isToday ? 'bg-blue-900/10' : ''}`}>
                <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.5)]' : 'text-gray-400'}`}>
                  {day}
                </span>
                
                {/* Mock Event Blocks */}
                {hasTask(day) && (
                  <div className="mt-1 px-2 py-1 rounded bg-[#1A1D2D] border border-[#2A2F45] text-xs text-blue-400 flex flex-col gap-1 overflow-hidden group">
                    <span className="font-semibold flex items-center gap-1"><Wrench className="w-3 h-3"/> HVAC PM</span>
                    <span className="text-[10px] text-gray-500 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><Clock className="w-2.5 h-2.5"/> 09:00 AM</span>
                  </div>
                )}
                
                {hasCriticalTask(day) && (
                  <div className="mt-1 px-2 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-xs text-rose-500 flex flex-col gap-1 overflow-hidden group">
                    <span className="font-semibold flex items-center gap-1"><Settings className="w-3 h-3"/> Generator</span>
                    <span className="text-[10px] text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">Vendor ETA 14:00</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
