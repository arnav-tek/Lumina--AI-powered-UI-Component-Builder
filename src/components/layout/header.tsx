"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { 
  Search, 
  Sun, 
  Moon, 
  ChevronRight,
  ChevronLeft,
  Copy,
  Home,
  Check
} from "lucide-react";

export function Header() {
  const { 
    sidebarCollapsed, 
    toggleSidebar, 
    currentTheme, 
    toggleTheme,
    activeTab
  } = useStore();

  const [copied, setCopied] = React.useState(false);

  const getBreadcrumbTitle = () => {
    switch (activeTab) {
      case "dashboard":
        return "System Analytics";
      case "studio":
        return "Workspace Editor";
      case "database":
        return "Database Relations";
      case "workflows":
        return "Workflows Pipeline";
      case "security":
        return "Security & Audits";
      case "settings":
        return "System Settings";
      default:
        return "Workspace Editor";
    }
  };

  const handleCopyCode = () => {
    // Mock copying sandbox code
    const codeSnippet = `export function GlowButton({ children }) {\n  return (\n    <button className="relative group px-6 py-2 bg-slate-950 border border-white/10 rounded-lg text-white transition-all hover:border-indigo-500/50 hover:shadow-[0_0_15px_-3px_rgba(99,102,241,0.4)]">\n      <span className="relative z-10">{children}</span>\n    </button>\n  );\n}`;
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="h-[60px] glass-surface flex items-center justify-between px-6 border-b border-border-base shrink-0 z-30 select-none">
      
      {/* Left side: Sidebar Toggle & Breadcrumbs */}
      <div className="flex items-center gap-4 min-w-0">
        
        {/* Toggle sidebar button */}
        <button
          onClick={toggleSidebar}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-base bg-background-chrome/40 hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-container shrink-0 cursor-pointer"
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {sidebarCollapsed ? <ChevronRight className="h-4.5 w-4.5" /> : <ChevronLeft className="h-4.5 w-4.5" />}
        </button>

        {/* Breadcrumb path */}
        <div className="hidden sm:flex items-center gap-2 text-text-secondary font-label-md text-label-md min-w-0 truncate">
          <Home className="h-4 w-4 shrink-0 text-text-secondary hover:text-text-primary transition-colors cursor-pointer" />
          <ChevronRight className="h-3.5 w-3.5 text-border-base shrink-0" />
          <span>Dashboard</span>
          <ChevronRight className="h-3.5 w-3.5 text-border-base shrink-0" />
          <span className="text-text-primary font-bold truncate">{getBreadcrumbTitle()}</span>
        </div>
      </div>

      {/* Right side: Search, Theme Toggle, Actions */}
      <div className="flex items-center gap-4 shrink-0">
        
        {/* Command Search Box */}
        <div className="relative hidden md:flex items-center">
          <Search className="absolute left-3.5 h-4.5 w-4.5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search components..."
            className="bg-background-chrome/50 border border-border-base rounded-full h-8 pl-10 pr-4 text-label-md font-label-md w-48 lg:w-60 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all text-text-primary"
          />
        </div>

        {/* Theme switcher */}
        <button
          onClick={toggleTheme}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-base bg-background-chrome/40 hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-container cursor-pointer shrink-0"
          aria-label="Toggle dark/light theme"
        >
          {currentTheme === "dark" ? (
            <Sun className="h-4.5 w-4.5 text-amber-400" />
          ) : (
            <Moon className="h-4.5 w-4.5 text-primary-container" />
          )}
        </button>

        {/* Copy Component Primary Action */}
        <button 
          onClick={handleCopyCode}
          className="h-8 px-4 bg-primary-container text-background-canvas rounded-lg font-label-md text-label-md font-bold uppercase tracking-wider cyan-glow transition-all active:scale-95 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-container cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 shrink-0" />
              <span>Copy Component</span>
            </>
          )}
        </button>
      </div>

    </header>
  );
}
