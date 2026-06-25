"use client";

import React from "react";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useStore } from "@/lib/store";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const { currentTheme } = useStore();
  const [mounted, setMounted] = React.useState(false);

  // Set mounted state once on client mount
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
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
      <div className="min-h-screen bg-background-canvas text-text-primary flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-container border-t-transparent" />
          <span className="text-sm font-medium text-text-secondary">Loading Lumina Workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full relative tech-grid bg-background-canvas overflow-hidden">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main workspace context */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10 h-full overflow-hidden">
        {/* Sticky top header bar */}
        <Header />

        {/* Scrollable page container */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
