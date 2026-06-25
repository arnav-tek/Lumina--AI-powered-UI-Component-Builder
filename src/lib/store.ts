import { create } from "zustand";

interface AppState {
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  activeWorkspace: string;
  currentTheme: "dark" | "light";
  activeTab: string;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleMobileMenu: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setActiveWorkspace: (workspace: string) => void;
  toggleTheme: () => void;
  setTheme: (theme: "dark" | "light") => void;
  setActiveTab: (tab: string) => void;
}

export const useStore = create<AppState>((set) => ({
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  activeWorkspace: "Lumina Studio",
  currentTheme: "dark",
  activeTab: "dashboard",
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  setActiveWorkspace: (workspace) => set({ activeWorkspace: workspace }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  toggleTheme: () =>
    set((state) => {
      const nextTheme = state.currentTheme === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        const root = document.documentElement;
        if (nextTheme === "dark") {
          root.classList.add("dark");
        } else {
          root.classList.remove("dark");
        }
      }
      return { currentTheme: nextTheme };
    }),
  setTheme: (theme) =>
    set(() => {
      if (typeof window !== "undefined") {
        const root = document.documentElement;
        if (theme === "dark") {
          root.classList.add("dark");
        } else {
          root.classList.remove("dark");
        }
      }
      return { currentTheme: theme };
    }),
}));
