"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { 
  LayoutDashboard, 
  Terminal, 
  Database, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  GitBranch,
  ShieldCheck,
  Layers
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Workspace", icon: LayoutDashboard, id: "dashboard" },
  { name: "AI Code Studio", icon: Terminal, id: "studio" },
  { name: "Database Schema", icon: Database, id: "database" },
  { name: "Workflows", icon: GitBranch, id: "workflows" },
  { name: "Security & Audits", icon: ShieldCheck, id: "security" },
  { name: "Settings", icon: Settings, id: "settings" },
];

export function Sidebar() {
  const { 
    sidebarCollapsed, 
    toggleSidebar, 
    activeWorkspace, 
    setActiveWorkspace 
  } = useStore();

  const [activeItem, setActiveItem] = React.useState("dashboard");
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = React.useState(false);

  const workspaces = ["Lumina Studio", "Enterprise API", "Sandbox App"];

  return (
    <motion.aside
      className={cn(
        "fixed inset-y-0 left-0 z-20 flex flex-col border-r border-border/40 bg-card/60 backdrop-blur-md transition-all duration-300",
        sidebarCollapsed ? "w-16" : "w-64"
      )}
      animate={{ width: sidebarCollapsed ? 64 : 256 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Top Branding Section */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-border/40">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-tr from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/30">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          {!sidebarCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-lg font-bold bg-clip-text text-transparent bg-linear-to-r from-slate-50 via-slate-100 to-slate-200"
            >
              Lumina
            </motion.span>
          )}
        </div>

        {!sidebarCollapsed && (
          <button
            onClick={toggleSidebar}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-border/40 bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Collapse sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Workspace Switcher */}
      <div className="p-3 border-b border-border/40 relative">
        <button
          onClick={() => !sidebarCollapsed && setShowWorkspaceDropdown(!showWorkspaceDropdown)}
          className={cn(
            "flex w-full items-center gap-2 rounded-lg p-2 transition-colors hover:bg-accent/50 text-left",
            sidebarCollapsed ? "justify-center" : ""
          )}
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary border border-border/30 text-indigo-400">
            <Layers className="h-4 w-4" />
          </div>
          {!sidebarCollapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="text-xs text-muted-foreground font-semibold">Active Hub</p>
              <p className="truncate text-sm font-medium text-foreground">{activeWorkspace}</p>
            </div>
          )}
        </button>

        <AnimatePresence>
          {showWorkspaceDropdown && !sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute left-3 right-3 top-full z-30 mt-1 rounded-lg border border-border bg-popover p-1.5 shadow-xl"
            >
              {workspaces.map((ws) => (
                <button
                  key={ws}
                  onClick={() => {
                    setActiveWorkspace(ws);
                    setShowWorkspaceDropdown(false);
                  }}
                  className={cn(
                    "flex w-full items-center rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-foreground",
                    activeWorkspace === ws ? "text-indigo-400 bg-accent/30 font-medium" : "text-muted-foreground"
                  )}
                >
                  {ws}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav List */}
      <nav className="flex-1 space-y-1 px-2 py-3 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              className={cn(
                "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-ring",
                isActive 
                  ? "text-foreground bg-accent/40 border-l-2 border-indigo-500 rounded-l-none" 
                  : "text-muted-foreground hover:bg-accent/20 hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "h-5 w-5 shrink-0 transition-colors",
                isActive ? "text-indigo-400" : "group-hover:text-foreground"
              )} />
              
              {!sidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="truncate"
                >
                  {item.name}
                </motion.span>
              )}

              {sidebarCollapsed && (
                <div className="absolute left-full ml-3 px-2 py-1 bg-popover border border-border rounded-md text-xs font-semibold whitespace-nowrap text-foreground opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50">
                  {item.name}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Profile Segment */}
      <div className="border-t border-border/40 p-3 flex flex-col gap-2 bg-slate-900/10">
        {sidebarCollapsed ? (
          <button 
            onClick={toggleSidebar} 
            className="flex h-10 w-full items-center justify-center rounded-lg hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        ) : (
          <div className="flex items-center gap-3 px-2 py-1.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 font-bold text-white text-xs border border-white/10 shadow-sm">
              JD
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-medium text-foreground">John Doe</p>
              <p className="truncate text-xs text-muted-foreground font-light">john@lumina.dev</p>
            </div>
            <div className="flex h-5 w-5 items-center justify-center rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold">
              PRO
            </div>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
