"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Database, 
  GitBranch, 
  ShieldCheck, 
  Play, 
  RefreshCw, 
  Cpu, 
  AlertCircle,
  Clock,
  TrendingUp,
  FileCode,
  CheckCircle2,
  Lock
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// Zod Schema for Prompt form
const promptSchema = z.object({
  prompt: z.string().min(5, "Prompt must be at least 5 characters long"),
  agentType: z.enum(["ui-builder", "db-architect", "agent-orchestrator"]),
});

type PromptFormValues = z.infer<typeof promptSchema>;

export function DashboardContent() {
  const { activeWorkspace } = useStore();
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "Lumina agent system initialized.",
    "Connected to local environment: dev-cluster-01",
    "Ready for user input."
  ]);
  const [compiling, setCompiling] = useState(false);
  const [activeSchemaNode, setActiveSchemaNode] = useState<string | null>(null);

  // Form setup
  const { 
    register, 
    handleSubmit, 
    reset,
    formState: { errors, isSubmitting } 
  } = useForm<PromptFormValues>({
    resolver: zodResolver(promptSchema),
    defaultValues: {
      prompt: "",
      agentType: "ui-builder"
    }
  });

  const onSubmit = async (data: PromptFormValues) => {
    // Simulate generation loading state
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setTerminalOutput(prev => [
      ...prev,
      `[AI Request] Dispatching ${data.agentType} agent...`,
      `[AI Agent] Generating specification for prompt: "${data.prompt}"`,
      `[AI Agent] Spec created successfully. Path: .planning/ai-spec-${Date.now()}.md`
    ]);
    reset();
  };

  const handleCompile = () => {
    setCompiling(true);
    setTerminalOutput(prev => [...prev, "[Compiler] Running build check..."]);
    setTimeout(() => {
      setCompiling(false);
      setTerminalOutput(prev => [
        ...prev,
        "[Compiler] ✓ TypeScript compilation successful.",
        "[Compiler] ✓ Tailwind CSS optimization pass completed.",
        "[Compiler] Bundle size: 84.2 kB (gzip: 24.1 kB)"
      ]);
    }, 1200);
  };

  return (
    <div className="space-y-6 select-none p-6">
      
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border-base pb-5">
        <div>
          <h1 className="font-kpi-value text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
            {activeWorkspace} Analytics
          </h1>
          <p className="text-body-sm text-text-secondary mt-1">
            Lumina console control center. Manage pipelines, database relations, and AI compile workflows.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[10px] text-text-secondary font-mono bg-background-chrome px-2.5 py-1 rounded-md border border-border-base">
            PID: 84729
          </span>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 animate-pulse" />
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">Console Live</span>
          </div>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { 
            title: "AI Token Usage", 
            value: "248.9k", 
            change: "+12.3% this week", 
            icon: Cpu, 
            color: "text-primary-container bg-primary-container/10 border-primary-container/20"
          },
          { 
            title: "Active Pipelines", 
            value: "14 / 16", 
            change: "92% success rate", 
            icon: GitBranch, 
            color: "text-purple-400 bg-purple-500/10 border-purple-500/20" 
          },
          { 
            title: "Database Latency", 
            value: "1.2 ms", 
            change: "Ultra-fast response", 
            icon: Database, 
            color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" 
          },
          { 
            title: "Security Shield", 
            value: "100%", 
            change: "0 active alerts", 
            icon: ShieldCheck, 
            color: "text-teal-400 bg-teal-500/10 border-teal-500/20" 
          },
        ].map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, type: "spring", stiffness: 100 }}
            whileHover={{ y: -2, borderColor: "rgba(0, 212, 255, 0.3)" }}
            className="rounded-lg border border-border-base bg-surface-card p-5 shadow-xl transition-all duration-300 relative overflow-hidden"
          >
            {/* Absolute radial background glow */}
            <div className="absolute inset-0 bg-radial-glow opacity-20 pointer-events-none" />
            
            <div className="flex items-center justify-between relative z-10">
              <span className="font-label-md text-label-md text-text-secondary uppercase font-semibold tracking-wider">{card.title}</span>
              <div className={cn("flex h-8 w-8 items-center justify-center rounded border shrink-0", card.color)}>
                <card.icon className="h-4 w-4" />
              </div>
            </div>
            
            <div className="mt-4 flex items-baseline gap-2 relative z-10">
              <span className="font-kpi-value text-kpi-value text-text-primary">{card.value}</span>
              <span className="text-[10px] text-text-secondary font-semibold flex items-center gap-0.5 whitespace-nowrap">
                <TrendingUp className="h-3.5 w-3.5 text-primary-container inline shrink-0" />
                {card.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bento Grid Layout Section */}
      <div className="grid gap-6 md:grid-cols-3">
        
        {/* Widget 1: Mock AI Code Studio (2 Column Span) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-1 md:col-span-2 rounded-lg border border-border-base bg-surface-card flex flex-col overflow-hidden shadow-2xl relative"
        >
          {/* Radial light glow behind studio */}
          <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />

          {/* IDE Window header */}
          <div className="flex h-10 items-center justify-between px-4 border-b border-border-base bg-background-chrome/40 z-10">
            <div className="flex items-center gap-2">
              <FileCode className="h-4 w-4 text-primary-container" />
              <span className="text-xs font-semibold text-text-primary font-mono">workspace_controller.tsx</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCompile}
                disabled={compiling}
                className="flex items-center gap-1.5 rounded bg-primary-container/10 hover:bg-primary-container/20 border border-primary-container/20 px-2.5 py-1 text-xs font-bold text-primary-container cursor-pointer disabled:opacity-50 transition-colors"
              >
                {compiling ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span>Run Build</span>
              </button>
            </div>
          </div>

          {/* Code display area */}
          <div className="flex-1 p-4 font-mono text-xs overflow-x-auto bg-slate-950/40 text-text-secondary min-h-[160px] border-b border-border-base z-10 select-all">
            <pre>
              <code>
{`import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function WorkspaceNode({ id, active }) {
  const { activeWorkspace } = useStore();
  
  return (
    <div className={cn(
      "p-4 rounded-xl border transition-all duration-300",
      active ? "border-primary-container/40 bg-primary-container/5" : "border-border-base/30"
    )}>
      <span className="font-semibold">{id}</span>
    </div>
  );
}`}
              </code>
            </pre>
          </div>

          {/* Terminal Console output log */}
          <div className="h-36 bg-slate-950/80 p-4 font-mono text-[9.5px] text-text-secondary overflow-y-auto flex flex-col gap-1 z-10">
            <div className="text-[10px] text-text-secondary/50 font-bold border-b border-white/5 pb-1.5 mb-1.5 uppercase tracking-wider">CONSOLE LOG OUTPUT</div>
            {terminalOutput.map((line, idx) => (
              <div key={idx} className={cn(
                "whitespace-pre-wrap font-mono",
                line.startsWith("[Compiler] ✓") ? "text-emerald-400" :
                line.startsWith("[AI Request]") ? "text-primary-container" :
                line.startsWith("[Compiler] Running") ? "text-warning" : "text-text-secondary/80"
              )}>
                {line}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Widget 2: Interactive Database Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="rounded-lg border border-border-base bg-surface-card p-5 flex flex-col shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-radial-glow opacity-15 pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-4 relative z-10">
            <Database className="h-4.5 w-4.5 text-primary-container" />
            <h2 className="text-sm font-semibold text-text-primary">Schema Visualizer</h2>
          </div>

          <div className="flex-1 flex flex-col justify-around relative border border-border-base bg-slate-950/40 rounded-lg p-3 min-h-[220px] z-10">
            {/* SVG Connector Wires */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 120,50 Q 190,80 120,120" stroke="rgba(0, 212, 255, 0.25)" strokeWidth="1.5" fill="none" strokeDasharray="3,3" />
              <path d="M 120,120 Q 170,165 120,200" stroke="rgba(124, 58, 237, 0.25)" strokeWidth="1.5" fill="none" />
            </svg>

            {[
              { id: "Users", fields: "id, email, role", color: "cyan" },
              { id: "Pipelines", fields: "id, userId, status", color: "purple" },
              { id: "AuditLogs", fields: "id, pipelineId, event", color: "green" }
            ].map((node) => {
              const isActive = activeSchemaNode === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setActiveSchemaNode(isActive ? null : node.id)}
                  className={cn(
                    "w-40 z-10 rounded-lg border p-2 bg-surface-card cursor-pointer transition-all duration-300 hover:scale-[1.02] select-none",
                    isActive 
                      ? "border-primary-container shadow-md shadow-primary-container/10" 
                      : "border-border-base hover:border-text-secondary"
                  )}
                >
                  <div className="flex items-center justify-between border-b border-border-base/40 pb-1 mb-1">
                    <span className="text-[10px] font-bold font-mono text-text-primary">{node.id}</span>
                    <span className={cn(
                      "h-1.5 w-1.5 rounded-full shrink-0",
                      node.color === "cyan" ? "bg-primary-container shadow-[0_0_6px_#00D4FF]" :
                      node.color === "purple" ? "bg-purple-500" : "bg-success"
                    )} />
                  </div>
                  <p className="text-[9px] font-mono text-text-secondary truncate">{node.fields}</p>
                </div>
              );
            })}
          </div>

          <p className="text-[10px] text-text-secondary mt-3 text-center relative z-10">
            Click table nodes to inspect schema relationships.
          </p>
        </motion.div>
      </div>

      {/* Grid: Audit Logs & AI Contract Generator */}
      <div className="grid gap-6 md:grid-cols-2">
        
        {/* Widget 3: AI Contract Generator / Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-lg border border-border-base bg-surface-card p-5 shadow-2xl flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-radial-glow opacity-15 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="h-4.5 w-4.5 text-primary-container" />
              <h2 className="text-sm font-semibold text-text-primary">AI Contract Generator</h2>
            </div>
            <p className="text-xs text-text-secondary mb-4 leading-relaxed">
              Submit a feature description to construct a structural AI Specification file contract.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wider text-text-secondary mb-1">Agent Strategy</label>
                <select
                  {...register("agentType")}
                  className="w-full rounded-lg border border-border-base bg-background-canvas px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all"
                >
                  <option value="ui-builder">UI/UX Builder (Design spec)</option>
                  <option value="db-architect">Database Architect (Migration spec)</option>
                  <option value="agent-orchestrator">Agent Orchestrator (Workflow contract)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wider text-text-secondary mb-1">Feature Description</label>
                <textarea
                  {...register("prompt")}
                  placeholder="e.g. Build a secure user authentication panel with Clerk integration and visual loaders."
                  rows={3}
                  className={cn(
                    "w-full rounded-lg border bg-background-canvas px-3 py-2.5 text-xs text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all resize-none",
                    errors.prompt ? "border-danger focus:ring-danger" : "border-border-base"
                  )}
                />
                {errors.prompt && (
                  <p className="text-[10px] text-danger mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3 shrink-0" />
                    {errors.prompt.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-9 rounded-lg bg-primary-container hover:brightness-110 font-bold text-xs text-background-canvas disabled:opacity-50 cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 transition-all shadow-md shadow-primary-container/20 focus-visible:ring-2 focus-visible:ring-primary-container uppercase tracking-wider"
              >
                {isSubmitting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                <span>Generate Spec Contract</span>
              </button>
            </form>
          </div>
        </motion.div>

        {/* Widget 4: Recent Activity Audit Logs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-lg border border-border-base bg-surface-card p-5 shadow-2xl flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-radial-glow opacity-15 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-4.5 w-4.5 text-primary-container" />
              <h2 className="text-sm font-semibold text-text-primary">Recent Audit Logs</h2>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[220px] pr-1">
              {[
                { time: "2 mins ago", event: "Pipeline completed successfully", type: "success", info: "Lumina-Build-08" },
                { time: "15 mins ago", event: "Security scan completed: 0 threats", type: "security", info: "Aegis Audit" },
                { time: "1 hour ago", event: "Database relation updated", type: "db", info: "Add workspace table" },
                { time: "4 hours ago", event: "Deploy failure resolved", type: "warning", info: "Invalid build configuration" },
              ].map((log, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start justify-between rounded-lg border border-border-base/40 bg-slate-950/20 p-3 hover:bg-surface-hover hover:border-primary-container/25 transition-all border border-transparent"
                >
                  <div className="flex gap-2.5">
                    {log.type === "success" && <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />}
                    {log.type === "security" && <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />}
                    {log.type === "db" && <Database className="h-4 w-4 text-primary-container shrink-0 mt-0.5" />}
                    {log.type === "warning" && <AlertCircle className="h-4 w-4 text-warning shrink-0 mt-0.5" />}
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-text-primary truncate">{log.event}</p>
                      <p className="text-[10px] text-text-secondary truncate mt-0.5">{log.info}</p>
                    </div>
                  </div>
                  <span className="text-[9.5px] text-text-secondary whitespace-nowrap font-medium ml-2">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex h-9 items-center justify-between rounded-lg border border-border-base bg-slate-950/30 px-3 mt-4 text-xs relative z-10 select-none">
            <span className="text-text-secondary flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-primary-container" />
              <span>Pipeline Encryption</span>
            </span>
            <span className="font-bold text-success uppercase tracking-wider text-[10px]">AES-256 Active</span>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
