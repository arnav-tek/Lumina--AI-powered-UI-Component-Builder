"use client";

import React from "react";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const { sidebarCollapsed, currentTheme } = useStore();
  const [mounted, setMounted] = React.useState(false);

  // Set mounted state once on client mount
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Sync client-side theme class when theme changes
  React.useEffect(() => {
    const root = document.documentElement;
    if (currentTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [currentTheme]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#030712] text-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
          <span className="text-sm font-medium text-slate-400">Loading Lumina Workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main workspace context */}
      <div className="flex flex-col min-h-screen">
        {/* Sticky top header bar */}
        <Header />

        {/* Dynamic page container based on sidebar collapsed width */}
        <main className={cn(
          "flex-1 p-6 transition-all duration-300",
          sidebarCollapsed ? "lg:ml-16" : "lg:ml-64"
        )}>
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
