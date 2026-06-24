"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  Sparkles,
  Command,
  HelpCircle,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const { 
    sidebarCollapsed, 
    toggleMobileMenu, 
    currentTheme, 
    toggleTheme 
  } = useStore();

  return (
    <header className={cn(
      "sticky top-0 z-10 flex h-16 w-full items-center justify-between border-b border-border/40 bg-background/65 px-4 backdrop-blur-md transition-all duration-300",
      sidebarCollapsed ? "lg:pl-20" : "lg:pl-68"
    )}>
      {/* Search Input Box */}
      <div className="flex flex-1 items-center gap-4">
        {/* Mobile menu trigger */}
        <button
          onClick={toggleMobileMenu}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/40 bg-card hover:bg-accent text-muted-foreground hover:text-foreground lg:hidden transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Command Menu Input Mock */}
        <div className="relative hidden max-w-md flex-1 md:block">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search dashboard or run action..."
            className="h-9 w-full rounded-lg border border-border/40 bg-card/40 pl-9 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all"
          />
          <div className="absolute top-1.5 right-2 flex items-center gap-0.5 rounded border border-border/50 bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground select-none">
            <Command className="h-2.5 w-2.5" />
            <span>K</span>
          </div>
        </div>
      </div>

      {/* Right-side quick tools */}
      <div className="flex items-center gap-3">
        {/* Quick launch create action */}
        <button className="hidden sm:flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-3 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-indigo-500">
          <Plus className="h-3.5 w-3.5" />
          <span>New Pipeline</span>
        </button>

        {/* Support tool */}
        <button 
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/40 bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Help & Documentation"
        >
          <HelpCircle className="h-4 w-4" />
        </button>

        {/* Notifications */}
        <button 
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border/40 bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
          aria-label="View notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-card" />
        </button>

        {/* Theme toggler */}
        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/40 bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Toggle dark/light theme"
        >
          {currentTheme === "dark" ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-400" />
          )}
        </button>

        {/* Sparkles visual status banner */}
        <div className="hidden items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-2.5 py-1 text-xs text-indigo-400 md:flex">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span className="font-medium">Lumina AI Connected</span>
        </div>
      </div>
    </header>
  );
}
