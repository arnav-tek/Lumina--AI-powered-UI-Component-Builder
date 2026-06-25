"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { 
  LayoutDashboard, 
  Terminal, 
  Database, 
  Settings, 
  Sparkles,
  GitBranch,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { name: "Projects Studio", icon: Terminal, id: "studio" },
  { name: "Database Schema", icon: Database, id: "database" },
  { name: "Workflows", icon: GitBranch, id: "workflows" },
  { name: "Security Audit", icon: ShieldCheck, id: "security" },
  { name: "Settings", icon: Settings, id: "settings" },
];

export function Sidebar() {
  const { 
    sidebarCollapsed,
    activeTab,
    setActiveTab
  } = useStore();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("lumina_logged_in");
    router.push("/login");
  };

  return (
    <motion.aside
      className={cn(
        "glass-surface h-full flex flex-col z-20 border-r border-border-base shrink-0 select-none overflow-hidden"
      )}
      animate={{ width: sidebarCollapsed ? 64 : 220 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Sidebar Header Branding */}
      <div className="h-[60px] flex items-center px-5 border-b border-border-base shrink-0 gap-3 overflow-hidden">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-tr from-primary-container to-secondary-container shadow-md shadow-primary-container/20">
          <Sparkles className="h-4.5 w-4.5 text-background-canvas" />
        </div>
        {!sidebarCollapsed && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-headline-md text-headline-md font-bold text-text-primary tracking-tight"
          >
            Lumina
          </motion.span>
        )}
      </div>

      {/* Nav List */}
      <nav className="flex-1 py-6 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-sm transition-all duration-200 group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-container",
                isActive 
                  ? "nav-active font-semibold" 
                  : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
              )}
            >
              <item.icon className={cn(
                "h-5 w-5 shrink-0 transition-colors",
                isActive ? "text-primary-container" : "text-text-secondary group-hover:text-text-primary"
              )} />
              
              {!sidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-label-md text-label-md truncate"
                >
                  {item.name}
                </motion.span>
              )}

              {sidebarCollapsed && (
                <div className="absolute left-16 ml-3 px-2 py-1 bg-background-chrome border border-border-base rounded-md text-xs font-semibold whitespace-nowrap text-text-primary opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 shadow-lg">
                  {item.name}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Profile Segment */}
      <div className="p-4 border-t border-border-base shrink-0 overflow-hidden">
        {sidebarCollapsed ? (
          <button 
            onClick={handleLogout}
            title="Log Out"
            className="flex h-10 w-full items-center justify-center rounded-full bg-linear-to-br from-primary-container to-secondary-container font-bold text-background-canvas text-sm shadow-md shadow-primary-container/10 cursor-pointer hover:brightness-110 active:scale-95 transition-all"
          >
            DE
          </button>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-3 bg-background-chrome rounded-lg flex items-center gap-3 border border-transparent transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-linear-to-br from-primary-container to-secondary-container flex items-center justify-center font-bold text-background-canvas text-xs border border-white/10 shrink-0">
              DE
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-label-md font-label-md truncate font-semibold text-text-primary">demo@gmail.com</p>
              <p className="text-label-sm font-label-sm text-text-secondary">Free Tier</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 text-text-secondary hover:text-danger hover:bg-white/5 rounded-md transition-colors cursor-pointer"
              title="Log Out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.aside>
  );
}
