"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Cpu, 
  Key, 
  User, 
  Save, 
  Check, 
  Eye, 
  EyeOff
} from "lucide-react";
import { cn } from "@/lib/utils";

export function SettingsView() {
  const [activeSubTab, setActiveSubTab] = React.useState<"profile" | "ai" | "keys">("profile");
  
  // Form states
  const [profileName, setProfileName] = React.useState("John Doe");
  const [profileEmail, setProfileEmail] = React.useState("john@lumina.dev");
  const [aiModel, setAiModel] = React.useState("gemini-3.5-flash");
  const [aiMaxTokens, setAiMaxTokens] = React.useState("4096");
  const [aiSystemPrompt, setAiSystemPrompt] = React.useState("You are Antigravity, a helpful coding AI...");
  const [apiKeyStripe, setApiKeyStripe] = React.useState("sk_test_51Nz...");
  const [apiKeyResend, setApiKeyResend] = React.useState("re_98fD...");
  
  const [showStripeKey, setShowStripeKey] = React.useState(false);
  const [showResendKey, setShowResendKey] = React.useState(false);
  const [showSavedNotification, setShowSavedNotification] = React.useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSavedNotification(true);
    setTimeout(() => {
      setShowSavedNotification(false);
    }, 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Left Col: Settings Navigation (1 Span) */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-1 bg-card border border-border/40 rounded-xl p-4 shadow-sm flex flex-col gap-2"
      >
        {[
          { id: "profile", label: "User Profile", icon: User },
          { id: "ai", label: "AI Co-Model Strategy", icon: Cpu },
          { id: "keys", label: "API Configuration Keys", icon: Key }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as typeof activeSubTab)}
            className={cn(
              "flex items-center gap-3 w-full px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all text-left cursor-pointer",
              activeSubTab === tab.id
                ? "bg-indigo-600/10 border-l-2 border-indigo-500 text-indigo-400 font-bold"
                : "text-slate-400 hover:bg-accent/30 hover:text-slate-200"
            )}
          >
            <tab.icon className="h-4 w-4 shrink-0" />
            <span>{tab.label}</span>
          </button>
        ))}
      </motion.div>

      {/* Right Cols: Form inputs panel (3 Spans) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:col-span-3 bg-card border border-border/40 rounded-xl p-6 shadow-sm flex flex-col justify-between min-h-[380px] relative"
      >
        <div className="absolute inset-0 bg-radial-glow opacity-25 pointer-events-none" />

        <form onSubmit={handleSaveSettings} className="space-y-6 z-10 flex-1 flex flex-col justify-between">
          <div className="space-y-6">
            {activeSubTab === "profile" && (
              <div className="space-y-4">
                <div className="border-b border-border/40 pb-3">
                  <h2 className="text-sm font-bold text-foreground">User Profile Settings</h2>
                  <p className="text-[10px] text-muted-foreground">Manage your identity and public email configs.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Display Name</label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="h-9 w-full rounded-lg border border-border/40 bg-card/50 px-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Email Address</label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="h-9 w-full rounded-lg border border-border/40 bg-card/50 px-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-sans"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeSubTab === "ai" && (
              <div className="space-y-4">
                <div className="border-b border-border/40 pb-3">
                  <h2 className="text-sm font-bold text-foreground">AI Co-Model Strategy</h2>
                  <p className="text-[10px] text-muted-foreground">Configure global strategy defaults and limits.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Active Core Model</label>
                    <select
                      value={aiModel}
                      onChange={(e) => setAiModel(e.target.value)}
                      className="h-9 w-full rounded-lg border border-border/40 bg-card/50 px-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                    >
                      <option value="gemini-3.5-flash">Gemini 3.5 Flash (Default)</option>
                      <option value="gemini-3.0-pro">Gemini 3.0 Pro (High-Reasoning)</option>
                      <option value="claude-3.5-sonnet">Claude 3.5 Sonnet</option>
                      <option value="gpt-5-codex">GPT-5.3 Codex</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Max Token Cap</label>
                    <input
                      type="number"
                      value={aiMaxTokens}
                      onChange={(e) => setAiMaxTokens(e.target.value)}
                      className="h-9 w-full rounded-lg border border-border/40 bg-card/50 px-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">System Instructions Prompt</label>
                  <textarea
                    rows={4}
                    value={aiSystemPrompt}
                    onChange={(e) => setAiSystemPrompt(e.target.value)}
                    className="w-full rounded-lg border border-border/40 bg-card/50 p-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                  />
                </div>
              </div>
            )}

            {activeSubTab === "keys" && (
              <div className="space-y-4">
                <div className="border-b border-border/40 pb-3">
                  <h2 className="text-sm font-bold text-foreground">API Configuration Keys</h2>
                  <p className="text-[10px] text-muted-foreground">Manage credentials for external SaaS integrations.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Stripe Private Key</label>
                    <div className="relative">
                      <input
                        type={showStripeKey ? "text" : "password"}
                        value={apiKeyStripe}
                        onChange={(e) => setApiKeyStripe(e.target.value)}
                        className="h-9 w-full rounded-lg border border-border/40 bg-card/50 pl-3 pr-10 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowStripeKey(!showStripeKey)}
                        className="absolute right-2 top-2 text-slate-400 hover:text-foreground cursor-pointer"
                      >
                        {showStripeKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Resend API Key</label>
                    <div className="relative">
                      <input
                        type={showResendKey ? "text" : "password"}
                        value={apiKeyResend}
                        onChange={(e) => setApiKeyResend(e.target.value)}
                        className="h-9 w-full rounded-lg border border-border/40 bg-card/50 pl-3 pr-10 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowResendKey(!showResendKey)}
                        className="absolute right-2 top-2 text-slate-400 hover:text-foreground cursor-pointer"
                      >
                        {showResendKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-border/40 pt-4 mt-6">
            <div className="flex items-center">
              <AnimatePresence>
                {showSavedNotification && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-emerald-400 font-semibold flex items-center gap-1"
                  >
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Settings saved successfully.</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 h-9 text-xs font-bold text-white shadow-md shadow-indigo-600/15 cursor-pointer active:scale-95 transition-all"
            >
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
