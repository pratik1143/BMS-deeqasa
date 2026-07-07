"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Activity, QrCode, FileText, Settings, Clock, Link2, Download, AlertTriangle } from "lucide-react";

interface AssetProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  asset: any;
}

export default function AssetProfileDrawer({ isOpen, onClose, asset }: AssetProfileDrawerProps) {
  if (!asset) return null;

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
            className="fixed top-0 right-0 h-screen w-[600px] bg-[#0C0E15] border-l border-[#1E2235] z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="h-20 px-8 flex items-center justify-between border-b border-[#1E2235] bg-[#080A10]/50 shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                  <Settings className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">{asset.name}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-mono text-gray-400">{asset.id}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="text-xs text-gray-400">{asset.category}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#121520] hover:bg-[#1E2235] border border-[#1E2235] text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 flex flex-col gap-8">
              
              {/* Quick Status Cards */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#121520] border border-[#1E2235]">
                  <div className="text-xs text-gray-500 mb-2 flex items-center gap-2"><Activity className="w-3.5 h-3.5" /> Health</div>
                  <div className={`text-sm font-semibold ${asset.health === 'Critical' ? 'text-rose-500' : asset.health === 'Warning' ? 'text-amber-500' : 'text-emerald-500'}`}>
                    {asset.health}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#121520] border border-[#1E2235]">
                  <div className="text-xs text-gray-500 mb-2 flex items-center gap-2"><Settings className="w-3.5 h-3.5" /> Status</div>
                  <div className="text-sm font-semibold text-white">{asset.status}</div>
                </div>
                <div className="p-4 rounded-xl bg-[#121520] border border-[#1E2235]">
                  <div className="text-xs text-gray-500 mb-2 flex items-center gap-2"><AlertTriangle className="w-3.5 h-3.5" /> Warranty</div>
                  <div className="text-sm font-semibold text-white">Valid (2 Yrs)</div>
                </div>
              </div>

              {/* Identity & Location */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Identity & Location</h3>
                <div className="p-5 rounded-xl bg-[#121520] border border-[#1E2235] grid grid-cols-2 gap-y-6 gap-x-8">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Manufacturer</div>
                    <div className="text-sm text-gray-200">{asset.vendor}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Serial Number</div>
                    <div className="text-sm text-gray-200 font-mono">SN-9988223311</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Location</div>
                    <div className="text-sm text-gray-200">{asset.location}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Exact Room</div>
                    <div className="text-sm text-gray-200">Mechanical Room 12-A</div>
                  </div>
                </div>
              </div>

              {/* QR & Barcode */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center justify-between">
                  Digital Identity
                  <button className="text-xs text-blue-500 hover:text-blue-400 flex items-center gap-1"><Download className="w-3 h-3"/> Print QR</button>
                </h3>
                <div className="p-5 rounded-xl bg-[#121520] border border-[#1E2235] flex items-center gap-6">
                  <div className="w-24 h-24 bg-white rounded-lg p-2 flex items-center justify-center shrink-0">
                    {/* Placeholder for real QR code */}
                    <QrCode className="w-16 h-16 text-black" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-2">Scan this QR code with the Mobile App or Scanner to instantly access this asset's service records and digital twin.</div>
                    <div className="px-3 py-1.5 rounded bg-[#1A1D2D] border border-[#2A2F45] inline-block text-xs font-mono text-gray-300">
                      deeqasa.com/a/AST-10042
                    </div>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Documents & Manuals</h3>
                <div className="flex flex-col gap-2">
                  <div className="p-3 rounded-lg bg-[#121520] border border-[#1E2235] flex items-center justify-between group hover:border-blue-500/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-rose-400" />
                      <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Operation_Manual_v2.pdf</span>
                    </div>
                    <Download className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div className="p-3 rounded-lg bg-[#121520] border border-[#1E2235] flex items-center justify-between group hover:border-blue-500/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-rose-400" />
                      <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Warranty_Certificate_2026.pdf</span>
                    </div>
                    <Download className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
                  </div>
                </div>
              </div>

              {/* Timeline Placeholder */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Lifecycle History</h3>
                <div className="p-5 rounded-xl bg-[#121520] border border-[#1E2235] flex flex-col gap-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm text-white">Routine Maintenance Completed</div>
                      <div className="text-xs text-gray-500 mt-1">by John Doe • {asset.lastServiced}</div>
                    </div>
                  </div>
                  <div className="flex gap-4 opacity-60">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center shrink-0">
                      <Settings className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm text-white">Asset Installed & Registered</div>
                      <div className="text-xs text-gray-500 mt-1">by System Admin • 2026-01-10</div>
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
