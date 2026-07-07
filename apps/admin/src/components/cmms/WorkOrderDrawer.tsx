"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Clock, AlertCircle, Wrench, FileText, Settings, User, MessageSquare, Paperclip, CheckSquare, ShieldCheck } from "lucide-react";

interface WorkOrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  workOrder: any;
}

export default function WorkOrderDrawer({ isOpen, onClose, workOrder }: WorkOrderDrawerProps) {
  if (!workOrder) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-[800px] bg-[#0C0E15] border-l border-[#1E2235] z-50 flex flex-col shadow-2xl"
          >
            {/* Header / Ticket Summary */}
            <div className="p-8 border-b border-[#1E2235] bg-[#080A10]/50 shrink-0 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]"></div>
              
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-mono font-bold text-gray-400 bg-[#121520] px-2 py-1 rounded border border-[#1E2235]">{workOrder.id}</span>
                    <div className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider border text-rose-500 bg-rose-500/10 border-rose-500/20">CRITICAL PRIORITY</div>
                    <div className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider border text-blue-500 bg-blue-500/10 border-blue-500/20">IN PROGRESS</div>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">{workOrder.title}</h2>
                  <p className="text-sm text-gray-400 max-w-2xl">Reported loud grinding noise and vibration from the main chiller unit on the roof. Requires immediate inspection and possible bearing replacement.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-[#121520] hover:bg-[#1E2235] border border-[#1E2235] text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-3 mt-8">
                <button className="h-9 px-6 bg-gradient-to-tr from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all">
                  <CheckSquare className="w-4 h-4" /> Mark Completed
                </button>
                <button className="h-9 px-4 bg-[#121520] hover:bg-[#1E2235] border border-[#1E2235] text-gray-300 rounded-lg text-sm font-medium transition-all">Pause Timer</button>
                <button className="h-9 px-4 bg-[#121520] hover:bg-[#1E2235] border border-[#1E2235] text-gray-300 rounded-lg text-sm font-medium transition-all">Reassign</button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#080A10]">
              
              <div className="p-8 grid grid-cols-12 gap-8">
                {/* Main Content (Left) */}
                <div className="col-span-8 flex flex-col gap-8">
                  
                  {/* Digital Checklist Engine */}
                  <div className="bg-[#0C0E15] border border-[#1E2235] rounded-xl overflow-hidden shadow-lg">
                    <div className="px-5 py-4 border-b border-[#1E2235] flex items-center justify-between bg-[#121520]/50">
                      <h3 className="text-sm font-bold text-white flex items-center gap-2"><CheckSquare className="w-4 h-4 text-blue-500"/> Mandatory Safety Checklist</h3>
                      <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">2/4 Done</span>
                    </div>
                    <div className="p-5 flex flex-col gap-4">
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input type="checkbox" defaultChecked className="mt-0.5 w-4 h-4 rounded border-gray-600 text-blue-500 focus:ring-blue-500 bg-[#121520] cursor-pointer" />
                        <div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors line-through opacity-50">Lockout/Tagout (LOTO) verification completed</span>
                        </div>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input type="checkbox" defaultChecked className="mt-0.5 w-4 h-4 rounded border-gray-600 text-blue-500 focus:ring-blue-500 bg-[#121520] cursor-pointer" />
                        <div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors line-through opacity-50">PPE worn (Gloves, Goggles, Hard Hat)</span>
                        </div>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input type="checkbox" className="mt-0.5 w-4 h-4 rounded border-[#2A2F45] text-blue-500 focus:ring-blue-500 bg-[#121520] cursor-pointer" />
                        <div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Inspect bearing housing for leaks</span>
                        </div>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input type="checkbox" className="mt-0.5 w-4 h-4 rounded border-[#2A2F45] text-blue-500 focus:ring-blue-500 bg-[#121520] cursor-pointer" />
                        <div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Upload photo of replaced bearing</span>
                          <div className="mt-2 w-full h-24 border-2 border-dashed border-[#2A2F45] hover:border-blue-500/50 rounded-lg flex items-center justify-center text-xs text-gray-500 transition-colors">
                            <CameraIcon /> Drag photo here or click to browse
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Activity & Comments */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-purple-500" /> Collaboration
                    </h3>
                    <div className="flex flex-col gap-4">
                      {/* Comment Box */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-1">AD</div>
                        <div className="flex-1 bg-[#0C0E15] border border-[#1E2235] rounded-xl overflow-hidden focus-within:border-blue-500/50 transition-colors shadow-lg">
                          <textarea 
                            rows={3} 
                            placeholder="Add an internal note or vendor update..." 
                            className="w-full bg-transparent p-4 text-sm text-white placeholder:text-gray-600 focus:outline-none resize-none"
                          />
                          <div className="px-4 py-3 border-t border-[#1E2235] bg-[#121520]/50 flex justify-between items-center">
                            <button className="text-gray-500 hover:text-white transition-colors"><Paperclip className="w-4 h-4" /></button>
                            <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded shadow transition-colors">Post Note</button>
                          </div>
                        </div>
                      </div>
                      
                      {/* Timeline Item */}
                      <div className="flex gap-3 ml-2 pl-2 border-l-2 border-[#1E2235]">
                        <div className="w-6 h-6 rounded-full bg-[#1E2235] border border-[#2A2F45] flex items-center justify-center -ml-[19px] shrink-0">
                          <Clock className="w-3 h-3 text-gray-400" />
                        </div>
                        <div className="pb-4">
                          <div className="text-xs text-gray-500 mb-1">Status changed to <strong className="text-blue-500">In Progress</strong> by Vendor App • 2 hours ago</div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Sidebar (Right) */}
                <div className="col-span-4 flex flex-col gap-6">
                  
                  {/* SLA Dashboard */}
                  <div className="p-5 bg-[#0C0E15] border border-rose-500/20 shadow-[0_0_20px_rgba(225,29,72,0.05)] rounded-xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-rose-500"></div>
                    <div className="text-xs font-bold text-gray-400 uppercase mb-3 flex items-center gap-1.5"><AlertCircle className="w-3 h-3 text-rose-500"/> SLA Engine Tracking</div>
                    <div className="flex items-end justify-between mb-2">
                      <div className="text-3xl font-bold text-rose-500 font-mono tracking-tighter">-45m</div>
                      <div className="text-xs text-gray-500 pb-1">Overdue</div>
                    </div>
                    <div className="w-full h-2 bg-[#121520] rounded-full overflow-hidden border border-[#1E2235]">
                      <div className="w-full h-full bg-rose-500 shadow-[0_0_10px_rgba(225,29,72,0.8)]"></div>
                    </div>
                    <div className="text-[10px] text-gray-500 mt-2">Target resolution was 14:00 today. SLA breach recorded.</div>
                  </div>

                  {/* Target Asset Profile */}
                  <div className="p-5 bg-[#0C0E15] border border-[#1E2235] rounded-xl shadow-lg">
                    <div className="text-xs font-bold text-gray-400 uppercase mb-3 flex items-center gap-1.5"><Wrench className="w-3 h-3 text-emerald-500"/> Linked Asset</div>
                    <div className="p-3 bg-[#121520] border border-[#1E2235] rounded-lg mb-4 hover:border-blue-500/50 transition-colors cursor-pointer group">
                      <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">Main Chiller Unit (CHL-01)</div>
                      <div className="text-xs text-gray-500 font-mono mt-1">North Building • Roof</div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Warranty</span>
                        <span className="text-emerald-500 flex items-center gap-1"><ShieldCheck className="w-3 h-3"/> Valid AMC</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Vendor</span>
                        <span className="text-white">Siemens AG</span>
                      </div>
                    </div>
                  </div>

                  {/* Assignment */}
                  <div className="p-5 bg-[#0C0E15] border border-[#1E2235] rounded-xl shadow-lg">
                    <div className="text-xs font-bold text-gray-400 uppercase mb-3 flex items-center gap-1.5"><User className="w-3 h-3 text-orange-500"/> Assignment</div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-purple-900 border-2 border-[#1E2235] flex items-center justify-center text-sm font-bold text-white shadow-lg">SS</div>
                      <div>
                        <div className="text-sm font-bold text-white">Sarah Smith</div>
                        <div className="text-xs text-gray-500">External Vendor (Siemens)</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

const CameraIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
)
