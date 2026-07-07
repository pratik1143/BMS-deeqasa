"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Building, Box, Server, DoorClosed, Layers, Square, Home, Cpu, Database } from "lucide-react";

interface TreeNode {
  id: string;
  name: string;
  type: 'portfolio' | 'campus' | 'building' | 'tower' | 'block' | 'floor' | 'unit' | 'common_area' | 'asset';
  children?: TreeNode[];
}

// Mock Data representing the asset hierarchy
const mockHierarchy: TreeNode[] = [
  {
    id: 'p-1',
    name: 'Global Real Estate',
    type: 'portfolio',
    children: [
      {
        id: 'c-1',
        name: 'Alpha Campus HQs',
        type: 'campus',
        children: [
          {
            id: 'b-1',
            name: 'North Building',
            type: 'building',
            children: [
              {
                id: 't-1',
                name: 'Tower A',
                type: 'tower',
                children: [
                  {
                    id: 'fl-1',
                    name: 'Floor 12 (Executive)',
                    type: 'floor',
                    children: [
                      { id: 'u-1', name: 'Suite 1201', type: 'unit' },
                      { 
                        id: 'ca-1', 
                        name: 'Executive Lounge', 
                        type: 'common_area',
                        children: [
                          { id: 'a-1', name: 'AHU-1201 (HVAC)', type: 'asset' },
                          { id: 'a-2', name: 'Lobby Display Screen', type: 'asset' },
                        ]
                      },
                    ]
                  },
                  { id: 'fl-2', name: 'Floor 11 (Operations)', type: 'floor' },
                  {
                    id: 'fl-mech',
                    name: 'Mechanical Floor',
                    type: 'floor',
                    children: [
                      { id: 'a-3', name: 'Main Chiller Unit', type: 'asset' },
                      { id: 'a-4', name: 'Backup Generator', type: 'asset' },
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

const getIconForType = (type: string) => {
  switch(type) {
    case 'portfolio': return <Home className="w-3.5 h-3.5 text-blue-500" />;
    case 'campus': return <Layers className="w-3.5 h-3.5 text-purple-500" />;
    case 'building': return <Building className="w-3.5 h-3.5 text-emerald-500" />;
    case 'tower': return <Server className="w-3.5 h-3.5 text-amber-500" />;
    case 'block': return <Box className="w-3.5 h-3.5 text-gray-400" />;
    case 'floor': return <Square className="w-3.5 h-3.5 text-cyan-500" />;
    case 'unit': return <DoorClosed className="w-3.5 h-3.5 text-indigo-400" />;
    case 'common_area': return <Cpu className="w-3.5 h-3.5 text-pink-500" />;
    case 'asset': return <Database className="w-3.5 h-3.5 text-rose-500" />;
    default: return <Box className="w-3.5 h-3.5 text-gray-500" />;
  }
};

const TreeItem = ({ node, depth = 0 }: { node: TreeNode, depth?: number }) => {
  const [isOpen, setIsOpen] = useState(depth < 2);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="w-full">
      <div 
        className="flex items-center py-1 px-2 hover:bg-[#1E2235] cursor-pointer group rounded-sm transition-colors"
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="w-4 h-4 flex items-center justify-center mr-1">
          {hasChildren && (
            <ChevronRight className={`w-3.5 h-3.5 text-gray-500 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
          )}
        </div>
        {getIconForType(node.type)}
        <span className="text-xs text-gray-300 ml-2 truncate group-hover:text-white transition-colors">
          {node.name}
        </span>
      </div>

      <AnimatePresence>
        {isOpen && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {node.children!.map((child) => (
              <TreeItem key={child.id} node={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function AssetExplorerTree() {
  return (
    <div className="w-full h-full flex flex-col bg-[#0C0E15]">
      {/* Header */}
      <div className="h-10 px-4 flex items-center justify-between shrink-0 border-b border-[#1E2235]">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Asset Registry Explorer</span>
      </div>
      
      {/* Tree View */}
      <div className="flex-1 overflow-y-auto custom-scrollbar py-2">
        {mockHierarchy.map((rootNode) => (
          <TreeItem key={rootNode.id} node={rootNode} />
        ))}
      </div>
    </div>
  );
}
