"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutWrapper } from "@/components/layout/layout-wrapper";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { StudioView } from "@/components/dashboard/studio-view";
import { DatabaseView } from "@/components/dashboard/database-view";
import { WorkflowsView } from "@/components/dashboard/workflows-view";
import { SecurityView } from "@/components/dashboard/security-view";
import { SettingsView } from "@/components/dashboard/settings-view";
import { useStore } from "@/lib/store";

export default function DashboardPage() {
  const { activeTab } = useStore();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("lumina_logged_in") === "true";
    if (!isLoggedIn) {
      router.push("/login");
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAuthorized(true);
    }
  }, [router]);

  if (!authorized) {
    return (
      <div className="bg-background-canvas min-h-screen flex flex-col items-center justify-center text-text-primary gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-container border-t-transparent"></div>
        <p className="text-body-base text-text-secondary animate-pulse">Verifying credentials...</p>
      </div>
    );
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardContent />;
      case "studio":
        return <StudioView />;
      case "database":
        return <DatabaseView />;
      case "workflows":
        return <WorkflowsView />;
      case "security":
        return <SecurityView />;
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <LayoutWrapper>
      {renderActiveView()}
    </LayoutWrapper>
  );
}
