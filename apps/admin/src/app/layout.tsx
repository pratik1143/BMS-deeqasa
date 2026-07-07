"use client";

import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import Link from "next/link";
import "./globals.css";
import { 
  Home, 
  LayoutGrid, 
  LineChart, 
  Calendar, 
  Folder, 
  Settings,
  X,
  Building,
  Server
} from "lucide-react";
import ExplorerTree from "../components/ExplorerTree";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-[#080A10] text-white antialiased overflow-hidden h-screen w-screen flex relative`}>
        
        {/* AMBIENT GLOWS */}
        <div className="bg-glow-blue"></div>
        <div className="bg-glow-orange"></div>

        {/* THIN SIDEBAR (Left - Activity Bar) */}
        <aside className="w-[60px] bg-[#0C0E15]/90 backdrop-blur-xl border-r border-[#1E2235] h-full flex flex-col items-center py-6 z-20 shrink-0">
          <Link href="/" className="w-10 h-10 bg-blue-600/20 text-blue-500 rounded-xl flex items-center justify-center mb-8 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Home className="w-5 h-5 fill-blue-500 text-blue-500" />
          </Link>

          <nav className="flex flex-col gap-6 flex-1">
            <Link href="/" className={`transition-colors relative ${pathname === '/' ? 'text-white' : 'text-gray-500 hover:text-white'}`}>
              <Folder className={`w-6 h-6 ${pathname === '/' ? 'text-white' : 'text-gray-500'}`} />
              {pathname === '/' && <div className="absolute -left-[14px] top-0 bottom-0 w-[3px] bg-blue-500 rounded-r-full"></div>}
            </Link>
            <Link href="/grid" className={`transition-colors relative ${pathname === '/grid' ? 'text-white' : 'text-gray-500 hover:text-white'}`}>
              <LayoutGrid className="w-5 h-5" />
              {pathname === '/grid' && <div className="absolute -left-[14px] top-0 bottom-0 w-[3px] bg-blue-500 rounded-r-full"></div>}
            </Link>
            <Link href="/analytics" className={`transition-colors relative ${pathname === '/analytics' ? 'text-white' : 'text-gray-500 hover:text-white'}`}>
              <LineChart className="w-5 h-5" />
              {pathname === '/analytics' && <div className="absolute -left-[14px] top-0 bottom-0 w-[3px] bg-blue-500 rounded-r-full"></div>}
            </Link>
            <Link href="/calendar" className={`transition-colors relative ${pathname === '/calendar' ? 'text-white' : 'text-gray-500 hover:text-white'}`}>
              <Calendar className="w-5 h-5" />
              {pathname === '/calendar' && <div className="absolute -left-[14px] top-0 bottom-0 w-[3px] bg-blue-500 rounded-r-full"></div>}
            </Link>
          </nav>

          <div className="flex flex-col items-center gap-6">
            <button className="text-gray-500 hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-lg">
              <div className="w-full h-full bg-[#121520] rounded-full border border-transparent"></div>
            </button>
          </div>
        </aside>

        {/* EXPLORER PANEL (VS Code style side bar) */}
        <aside className="w-[280px] bg-[#0C0E15]/95 backdrop-blur-xl border-r border-[#1E2235] h-full z-10 shrink-0 shadow-2xl">
          <ExplorerTree />
        </aside>

        {/* MAIN WORKSPACE (Editor Area) */}
        <div className="flex-1 flex flex-col min-w-0 h-full z-10 relative bg-[#080A10]/50 backdrop-blur-sm">
          
          {/* WORKSPACE TABS ENGINE */}
          <div className="h-10 bg-[#0C0E15]/95 border-b border-[#1E2235] flex overflow-x-auto custom-scrollbar shrink-0">
            {/* Active Tab */}
            <div className="h-full flex items-center gap-2 px-4 bg-[#121520] border-t-2 border-t-blue-500 border-r border-r-[#1E2235] min-w-[150px] group cursor-pointer">
              <Home className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-xs text-white truncate flex-1 font-medium">Mission Control</span>
              <button className="p-0.5 rounded hover:bg-[#2A2F45] opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="w-3.5 h-3.5 text-gray-400" />
              </button>
            </div>
            {/* Inactive Tab */}
            <div className="h-full flex items-center gap-2 px-4 border-r border-r-[#1E2235] min-w-[180px] group cursor-pointer hover:bg-[#121520]/50 transition-colors">
              <Building className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-xs text-gray-400 truncate flex-1">Alpha Campus HQs</span>
              <button className="p-0.5 rounded hover:bg-[#2A2F45] opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="w-3.5 h-3.5 text-gray-400" />
              </button>
            </div>
            {/* Inactive Tab */}
            <div className="h-full flex items-center gap-2 px-4 border-r border-r-[#1E2235] min-w-[150px] group cursor-pointer hover:bg-[#121520]/50 transition-colors">
              <Server className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-xs text-gray-400 truncate flex-1">Tower A Overview</span>
              <button className="p-0.5 rounded hover:bg-[#2A2F45] opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="w-3.5 h-3.5 text-gray-400" />
              </button>
            </div>
          </div>

          {/* BREADCRUMBS */}
          <div className="h-8 bg-[#121520] border-b border-[#1E2235] flex items-center px-4 shrink-0 shadow-sm">
            <span className="text-[10px] text-gray-400 font-mono">Global Real Estate / Mission Control</span>
          </div>

          {/* TAB CONTENT (PAGE) */}
          <main className="flex-1 overflow-y-auto p-6 custom-scrollbar relative">
            {children}
          </main>
        </div>

      </body>
    </html>
  );
}
