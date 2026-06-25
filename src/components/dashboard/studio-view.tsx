"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, 
  Send, 
  Sparkles, 
  RefreshCw,
  FolderOpen,
  FileCode,
  Folder,
  SendHorizontal,
  Layers,
  History,
  Info,
  Sliders,
  Terminal,
  Plus,
  Eye
} from "lucide-react";
import { cn } from "@/lib/utils";

import { compilePrompt } from "@/lib/generation";

// Custom preview mapping for generated components
const previewComponents = {
  button: (blurDepth: number, opacity: number) => (
    <div 
      className="flex flex-col items-center justify-center p-8 rounded-lg border border-primary-container/20 transition-all shadow-2xl relative max-w-xs text-center select-none"
      style={{
        backdropFilter: `blur(${blurDepth}px)`,
        backgroundColor: `rgba(17, 22, 56, ${opacity / 100})`,
      }}
    >
      <div className="w-16 h-16 rounded-full border-2 border-primary-container flex items-center justify-center bg-primary-container/5 mb-6 animate-pulse select-none">
        <Sparkles className="h-8 w-8 text-primary-container" />
      </div>
      <button className="relative group px-8 py-3.5 bg-slate-950 border border-white/10 rounded-lg text-white font-bold transition-all hover:border-primary-container hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:scale-105 active:scale-95 duration-300 select-none">
        Initialize System
      </button>
    </div>
  ),
  card: (blurDepth: number, opacity: number) => (
    <div 
      className="glass-surface p-6 rounded-lg max-w-sm flex flex-col gap-4 text-center border-primary-container/20 shadow-2xl select-none"
      style={{
        backdropFilter: `blur(${blurDepth}px)`,
        backgroundColor: `rgba(17, 22, 56, ${opacity / 100})`,
      }}
    >
      <div className="text-primary-container font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-1 select-none">
        <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-ping" />
        Telemetry Node
      </div>
      <h2 className="text-xl font-bold text-text-primary tracking-tight select-none">System Overload Detected</h2>
      <p className="text-xs text-text-secondary leading-relaxed select-none">All reactor cooling pumps running at 115% throttle capacity.</p>
      <div className="h-1 bg-background-chrome rounded-full overflow-hidden mt-2 select-none">
        <div className="h-full bg-primary-container w-[85%] shadow-[0_0_8px_#00D4FF]"></div>
      </div>
    </div>
  ),
  login: (blurDepth: number, opacity: number) => (
    <div 
      className="p-6 rounded-lg border border-border-base max-w-xs w-full flex flex-col gap-3.5 shadow-2xl select-none"
      style={{
        backdropFilter: `blur(${blurDepth}px)`,
        backgroundColor: `rgba(17, 22, 56, ${opacity / 100})`,
      }}
    >
      <span className="text-headline-sm text-text-primary font-bold select-none">Micro Login</span>
      <input 
        type="email" 
        placeholder="name@company.com" 
        disabled
        className="w-full bg-background-canvas border border-border-base rounded px-3 py-2 text-xs text-text-primary focus:outline-none select-none" 
      />
      <input 
        type="password" 
        placeholder="••••••••" 
        disabled
        className="w-full bg-background-canvas border border-border-base rounded px-3 py-2 text-xs text-text-primary focus:outline-none select-none" 
      />
      <button className="w-full bg-primary-container text-background-canvas py-2.5 rounded text-xs font-bold active:scale-[0.98] transition-all select-none">Sign In</button>
    </div>
  ),
  default: (blurDepth: number, opacity: number) => (
    <div 
      className="p-8 rounded-lg border border-border-base text-center shadow-2xl select-none"
      style={{
        backdropFilter: `blur(${blurDepth}px)`,
        backgroundColor: `rgba(17, 22, 56, ${opacity / 100})`,
      }}
    >
      <p className="text-sm font-semibold text-text-primary select-none">Lumina AI V1.0 Console</p>
      <p className="text-xs text-text-secondary mt-1 select-none">Describe a component to start compiling visual mockups.</p>
    </div>
  )
};

export function StudioView() {
  const [prompt, setPrompt] = useState("");
  const [activeComponent, setActiveComponent] = useState<"button" | "card" | "login" | "default">("default");
  
  // Properties state
  const [blurDepth, setBlurDepth] = useState(24);
  const [opacity, setOpacity] = useState(40);

  // Editor code state
  const [editorContent, setEditorContent] = useState("");
  const [compiling, setCompiling] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  // Console terminal output logs
  const [logs, setLogs] = useState<string[]>([
    "Connected to Node-A - compiler online",
    "Active context: main*",
    "Lumina AI v1.2.0 initial checks green."
  ]);

  // Sidebar Drawers (Folder tree, AI Copilot)
  const [activeRightDrawer, setActiveRightDrawer] = useState<"files" | "chat" | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: "Hello! I am your AI Builder assistant. Ask me to generate styles or extend editor specifications." }
  ]);
  const [aiTyping, setAiTyping] = useState(false);

  // File explorer node tree
  const fileTree = [
    { name: "src", type: "folder", isOpen: true, children: [
      { name: "app", type: "folder", children: [
        { name: "page.tsx", type: "file" },
        { name: "layout.tsx", type: "file" }
      ]},
      { name: "components", type: "folder", children: [
        { name: "Telemetry.tsx", type: "file" },
        { name: "GlowButton.tsx", type: "file" }
      ]}
    ]},
    { name: "package.json", type: "file" },
    { name: "tsconfig.json", type: "file" }
  ];

  // Initialize editor content once on load
  useEffect(() => {
    compilePrompt("").then(res => setEditorContent(res.code));
  }, []);

  const handleCompile = async () => {
    if (compiling) return;
    setCompiling(true);
    setLogs(prev => [...prev, `[Compiler] Scanning prompt...`]);

    const result = await compilePrompt(prompt);

    setLogs(prev => [
      ...prev,
      `[Compiler] Parsing specification: "${prompt || "default config"}"`,
      `[Compiler] Generating React template...`,
      `[Compiler] ✓ Compilation successful. Mapped to target: ${result.name.toUpperCase()}.`
    ]);

    setActiveComponent(result.previewType);
    setEditorContent(result.code);
    setCompiling(false);
    setPrompt("");
  };

  const handleRunCode = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs(prev => [...prev, `[Runner] Initializing sandboxed Hot Module Reload (HMR)...`]);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setLogs(prev => [
      ...prev,
      `[Runner] Syncing build assets: telemtry.tsx`,
      `[Runner] ✓ HMR compile pass successful. Staging updated.`
    ]);
    setIsRunning(false);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");
    setAiTyping(true);

    setTimeout(() => {
      setAiTyping(false);
      let response = "";
      if (userMsg.toLowerCase().includes("button")) {
        response = "I can modify the button to use purple glow styles! Let me know if you would like me to rewrite the editor block.";
      } else if (userMsg.toLowerCase().includes("schema")) {
        response = "I recommend checking the 'Database Schema' tab in the left sidebar to inspect relational user mapping.";
      } else {
        response = "I have analyzed your prompt. I recommend utilizing responsive flex grid paddings (`gap-6`) to fit visual hierarchies.";
      }
      setChatMessages(prev => [...prev, { sender: "ai", text: response }]);
    }, 1000);
  };

  interface FileNode {
    name: string;
    type: string;
    isOpen?: boolean;
    children?: FileNode[];
  }

  // Helper render file tree
  const renderTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map((node, i) => (
      <div key={i} className="select-none">
        <div 
          className={cn(
            "flex items-center gap-2 py-1.5 px-2.5 rounded-sm hover:bg-slate-800/30 text-xs font-medium cursor-pointer text-text-secondary hover:text-text-primary"
          )}
          style={{ paddingLeft: `${depth * 14 + 10}px` }}
        >
          {node.type === "folder" ? (
            <>
              <Folder className="h-4 w-4 text-primary-container shrink-0" />
              <span>{node.name}</span>
            </>
          ) : (
            <>
              <FileCode className="h-4 w-4 text-text-secondary shrink-0" />
              <span className="truncate">{node.name}</span>
            </>
          )}
        </div>
        {node.children && renderTree(node.children, depth + 1)}
      </div>
    ));
  };

  return (
    <div className="flex flex-col gap-gap-layout h-[calc(100vh-84px)] relative pr-[60px]">
      
      {/* 1. Prompt Input Panel */}
      <section className="glass-surface rounded-lg p-5 border border-border-base shrink-0 select-none">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary-container" />
            <h3 className="text-label-md font-bold uppercase tracking-widest text-text-secondary">Describe your component</h3>
          </div>
          <div className="relative flex items-center">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleCompile();
                }
              }}
              placeholder="Describe what you want to compile (e.g. 'glowing hover button', 'pricing layout', 'telemetry grid card')..."
              className="w-full bg-background-chrome/30 border border-border-base rounded-lg p-3.5 pr-14 text-body-base text-text-primary focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all resize-none h-[68px] placeholder:text-text-secondary/50"
            />
            <button 
              onClick={handleCompile}
              disabled={compiling}
              className="absolute bottom-3 right-3 p-2 bg-primary-container text-background-canvas rounded-lg cyan-glow transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              aria-label="Send prompt to compile"
            >
              {compiling ? <RefreshCw className="h-4.5 w-4.5 animate-spin" /> : <Send className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Workspace Content: Code Editor (Left) & Preview Panel (Right) */}
      <div className="flex flex-col lg:flex-row gap-gap-layout flex-1 min-h-0 min-w-0 select-none">
        
        {/* Code Editor Panel */}
        <section className="flex-1 flex flex-col glass-surface rounded-lg overflow-hidden border border-border-base min-w-0 min-h-[220px]">
          
          {/* Editor Tab Header */}
          <div className="flex items-center justify-between px-4 h-9 bg-background-chrome/60 border-b border-border-base shrink-0">
            <div className="flex items-center gap-2">
              <FileCode className="h-4.5 w-4.5 text-primary-container" />
              <span className="font-label-md text-label-md uppercase tracking-wider text-text-secondary font-bold">editor.tsx</span>
            </div>
            
            <button 
              onClick={handleRunCode}
              disabled={isRunning}
              className="flex items-center gap-1.5 rounded bg-primary-container/10 border border-primary-container/20 px-2.5 py-1 text-xs font-bold text-primary-container hover:bg-primary-container/20 cursor-pointer transition-colors active:scale-95 disabled:opacity-50"
            >
              {isRunning ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
              <span>Compile</span>
            </button>
          </div>

          {/* Code Textarea editor */}
          <div className="flex-1 relative font-mono text-xs flex min-h-0">
            {/* Gutter Line Numbers */}
            <div className="w-9 bg-slate-950/30 border-r border-border-base/40 text-text-secondary/40 text-right pr-2 py-4 select-none flex flex-col gap-[3px] font-mono shrink-0">
              {editorContent.split("\n").map((_, i) => (
                <div key={i} className="h-[18px]">{i + 1}</div>
              ))}
            </div>
            
            <textarea
              value={editorContent}
              onChange={(e) => setEditorContent(e.target.value)}
              className="flex-1 bg-slate-950/15 p-4 text-text-primary focus:outline-none focus:ring-0 leading-[18px] font-mono overflow-auto resize-none min-h-0 w-full"
              style={{ tabSize: 2 }}
            />
          </div>

          {/* Small terminal output logs at bottom */}
          <div className="h-32 bg-slate-950 border-t border-border-base/55 flex flex-col shrink-0 overflow-hidden">
            <div className="h-7 bg-slate-950 border-b border-border-base/40 flex items-center px-4 justify-between shrink-0">
              <div className="flex items-center gap-1.5 text-text-secondary">
                <Terminal className="h-3.5 w-3.5" />
                <span className="text-[9.5px] font-bold uppercase tracking-wider">Compiler Console</span>
              </div>
              <button 
                onClick={() => setLogs([])}
                className="text-[8.5px] font-bold text-text-secondary/60 hover:text-text-primary px-1.5 py-0.5 rounded border border-border-base/30 hover:bg-slate-900 transition-colors"
              >
                Clear Log
              </button>
            </div>
            <div className="flex-1 p-3.5 overflow-y-auto font-mono text-[10px] text-text-secondary leading-relaxed space-y-1">
              {logs.map((log, idx) => (
                <div key={idx} className={cn(
                  "whitespace-pre-wrap font-mono",
                  log.includes("✓") ? "text-success" :
                  log.includes("[Compiler]") ? "text-primary-container" :
                  log.includes("[Runner]") ? "text-purple-400" : "text-text-secondary/80"
                )}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Preview Panel */}
        <section className="flex-1 flex flex-col glass-surface rounded-lg overflow-hidden border border-border-base min-w-0 min-h-[220px] relative">
          
          {/* Preview Tab Header */}
          <div className="flex items-center justify-between px-4 h-9 bg-background-chrome/60 border-b border-border-base shrink-0">
            <div className="flex items-center gap-2">
              <Eye className="h-4.5 w-4.5 text-success animate-pulse" />
              <span className="font-label-md text-label-md uppercase tracking-wider text-text-secondary font-bold">Live Sandbox</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-text-secondary/70">1280 x 720</span>
              <button 
                onClick={handleRunCode}
                className="text-text-secondary hover:text-text-primary transition-colors cursor-pointer focus-visible:outline-none"
                aria-label="Refresh compilation staging"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Rendering Area */}
          <div className="flex-1 bg-[#0A0E27] relative flex flex-col items-center justify-center p-8 overflow-hidden tech-grid min-h-0 w-full select-none">
            
            {/* Dynamic visual matching active state */}
            {previewComponents[activeComponent](blurDepth, opacity)}

            {/* Properties Overlay Sliders (Bottom Right) */}
            <div className="absolute right-4 bottom-4 w-52 glass-surface rounded-lg border border-border-base p-4 shadow-2xl select-none z-10">
              <h4 className="font-label-sm text-label-sm uppercase tracking-wider text-text-secondary mb-3 flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5 text-primary-container" />
                <span>Adjust Filter</span>
              </h4>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-text-secondary/80">
                    <span className="uppercase">Blur Depth</span>
                    <span className="text-primary-container">{blurDepth}px</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="40" 
                    value={blurDepth}
                    onChange={(e) => setBlurDepth(parseInt(e.target.value))}
                    className="w-full h-1 bg-background-chrome rounded-lg appearance-none cursor-pointer accent-primary-container focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-text-secondary/80">
                    <span className="uppercase">Opacity</span>
                    <span className="text-primary-container">{opacity}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="90" 
                    value={opacity}
                    onChange={(e) => setOpacity(parseInt(e.target.value))}
                    className="w-full h-1 bg-background-chrome rounded-lg appearance-none cursor-pointer accent-primary-container focus:outline-none"
                  />
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* 3. Status Bar Footer */}
      <footer className="h-8 bg-background-chrome/90 backdrop-blur-md border border-border-base rounded-md flex items-center justify-between px-4 shrink-0 select-none">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_6px_rgba(16,185,129,0.8)] animate-pulse shrink-0"></span>
            <span className="text-[10px] font-bold text-text-secondary uppercase">Connected to Node-A</span>
          </div>
          <div className="flex items-center gap-1 text-text-secondary shrink-0">
            <span className="text-[10px] text-text-secondary">main*</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-text-secondary text-[10px] font-semibold">
          <span>UTF-8</span>
          <span>Spaces: 2</span>
          <span className="text-primary-container">Lumina AI v1.2.0</span>
        </div>
      </footer>

      {/* 4. Collapsible Right Layers/Drawers Sidebar */}
      <aside className="absolute right-0 top-0 w-[50px] glass-surface h-full flex flex-col border-l border-border-base z-20 shrink-0 items-center py-6 gap-6 select-none justify-between">
        
        {/* Toggle Controls */}
        <div className="flex flex-col items-center gap-4 w-full">
          <button 
            onClick={() => setActiveRightDrawer(activeRightDrawer === "files" ? null : "files")}
            className={cn(
              "p-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none",
              activeRightDrawer === "files" ? "text-primary-container bg-primary-container/10 border border-primary-container/20" : "text-text-secondary hover:text-text-primary"
            )}
            aria-label="Toggle project file explorer"
          >
            <FolderOpen className="h-5 w-5" />
          </button>
          
          <button 
            onClick={() => setActiveRightDrawer(activeRightDrawer === "chat" ? null : "chat")}
            className={cn(
              "p-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none",
              activeRightDrawer === "chat" ? "text-primary-container bg-primary-container/10 border border-primary-container/20" : "text-text-secondary hover:text-text-primary"
            )}
            aria-label="Toggle AI copilot chat assistant"
          >
            <Sparkles className="h-5 w-5" />
          </button>

          <div className="w-6 h-px bg-border-base/55 my-1" />

          <button className="p-2 text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none cursor-pointer">
            <Layers className="h-5 w-5" />
          </button>
          <button className="p-2 text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none cursor-pointer">
            <History className="h-5 w-5" />
          </button>
        </div>

        {/* Info button */}
        <button className="p-2 text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none cursor-pointer">
          <Info className="h-5 w-5" />
        </button>

      </aside>

      {/* Right Drawer Sliding Panel */}
      <AnimatePresence>
        {activeRightDrawer && (
          <motion.div 
            initial={{ opacity: 0, x: 260 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 260 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="absolute top-0 right-[50px] w-64 h-full glass-surface border-l border-border-base z-15 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Drawer 1: File Explorer */}
            {activeRightDrawer === "files" && (
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border-base shrink-0 select-none">
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-text-primary">
                    <FolderOpen className="h-4 w-4 text-primary-container" />
                    <span>Project files</span>
                  </div>
                  <button className="p-1 rounded hover:bg-white/5 border border-border-base/30 text-text-secondary hover:text-text-primary shrink-0 focus-visible:outline-none cursor-pointer">
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto py-3">
                  {renderTree(fileTree)}
                </div>
              </div>
            )}

            {/* Drawer 2: AI Partner Chat */}
            {activeRightDrawer === "chat" && (
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border-base shrink-0 select-none">
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-text-primary">
                    <Sparkles className="h-4 w-4 text-primary-container animate-pulse" />
                    <span>AI Copilot</span>
                  </div>
                  <span className="h-1.5 w-1.5 rounded-full bg-success ring-2 ring-emerald-500/25" />
                </div>

                {/* History */}
                <div className="flex-1 p-3 overflow-y-auto space-y-3.5">
                  {chatMessages.map((msg, idx) => (
                    <div 
                      key={idx}
                      className={cn(
                        "p-2.5 rounded-lg text-xs leading-relaxed max-w-[85%] font-sans",
                        msg.sender === "user" 
                          ? "ml-auto bg-primary-container text-background-canvas rounded-tr-none font-bold" 
                          : "bg-background-chrome/50 border border-border-base text-text-primary rounded-tl-none"
                      )}
                    >
                      {msg.text}
                    </div>
                  ))}
                  {aiTyping && (
                    <div className="bg-background-chrome/50 border border-border-base p-2.5 rounded-lg rounded-tl-none w-16 flex items-center justify-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-text-secondary animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-text-secondary animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-text-secondary animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  )}
                </div>

                {/* Chat input box */}
                <div className="p-3 border-t border-border-base shrink-0">
                  <div className="relative">
                    <input 
                      type="text"
                      placeholder="Ask AI partner..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendChat();
                      }}
                      className="w-full bg-slate-950 border border-border-base rounded-lg h-9 pl-3 pr-9 text-xs focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all"
                    />
                    <button 
                      onClick={handleSendChat}
                      className="absolute right-1 top-1 h-7 w-7 rounded bg-primary-container text-background-canvas flex items-center justify-center hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                    >
                      <SendHorizontal className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
