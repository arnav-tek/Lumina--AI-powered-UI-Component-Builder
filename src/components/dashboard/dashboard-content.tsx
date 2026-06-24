"use client";

import React from "react";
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
  const [terminalOutput, setTerminalOutput] = React.useState<string[]>([
    "Lumina agent system initialized.",
    "Connected to local environment: dev-cluster-01",
    "Ready for user input."
  ]);
  const [compiling, setCompiling] = React.useState(false);
  const [activeSchemaNode, setActiveSchemaNode] = React.useState<string | null>(null);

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
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {activeWorkspace} Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Lumina Pro workspace control center. Manage pipelines, database relations, and AI agents.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono bg-card px-2.5 py-1 rounded-md border border-border/30">
            PID: 84729
          </span>
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
          <span className="text-xs font-semibold text-emerald-400">Live</span>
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
            color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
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
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-border/40 bg-card p-5 shadow-sm hover:border-indigo-500/30 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground font-medium">{card.title}</span>
              <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg border", card.color)}>
                <card.icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-foreground">{card.value}</span>
              <span className="text-xs text-muted-foreground font-semibold flex items-center gap-0.5">
                <TrendingUp className="h-3 w-3 text-indigo-400 inline" />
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
          transition={{ delay: 0.4 }}
          className="col-span-1 md:col-span-2 rounded-xl border border-border/40 bg-card flex flex-col overflow-hidden shadow-sm relative"
        >
          {/* Radial light glow behind studio */}
          <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />

          {/* IDE Window header */}
          <div className="flex h-12 items-center justify-between px-4 border-b border-border/40 bg-slate-950/20 z-10">
            <div className="flex items-center gap-2">
              <FileCode className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-semibold text-foreground font-mono">workspace_controller.tsx</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCompile}
                disabled={compiling}
                className="flex items-center gap-1.5 rounded bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 px-2.5 py-1 text-xs font-bold text-indigo-400 cursor-pointer disabled:opacity-50 transition-colors"
              >
                {compiling ? (
                  <RefreshCw className="h-3 w-3 animate-spin" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
                <span>Run Build</span>
              </button>
            </div>
          </div>

          {/* Code display area */}
          <div className="flex-1 p-4 font-mono text-xs overflow-x-auto bg-slate-950/40 text-slate-300 min-h-[160px] border-b border-border/40 z-10">
            <pre>
              <code>
{`import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function WorkspaceNode({ id, active }) {
  const { activeWorkspace } = useStore();
  
  return (
    <div className={cn(
      "p-4 rounded-xl border transition-all duration-300",
      active ? "border-indigo-500/40 bg-indigo-500/5" : "border-border/30"
    )}>
      <span className="font-semibold">{id}</span>
    </div>
  );
}`}
              </code>
            </pre>
          </div>

          {/* Terminal Console output log */}
          <div className="h-40 bg-slate-950/70 p-4 font-mono text-[10px] text-slate-400 overflow-y-auto flex flex-col gap-1 z-10">
            <div className="text-xs text-muted-foreground font-bold border-b border-border/10 pb-1 mb-1">CONSOLE OUTPUT</div>
            {terminalOutput.map((line, idx) => (
              <div key={idx} className={cn(
                "whitespace-pre-wrap",
                line.startsWith("[Compiler] ✓") ? "text-emerald-400" :
                line.startsWith("[AI Request]") ? "text-indigo-400" :
                line.startsWith("[Compiler] Running") ? "text-amber-400" : "text-slate-400"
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
          transition={{ delay: 0.5 }}
          className="rounded-xl border border-border/40 bg-card p-5 flex flex-col shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Database className="h-4 w-4 text-indigo-400" />
            <h2 className="text-sm font-semibold text-foreground">Schema Visualizer</h2>
          </div>

          <div className="flex-1 flex flex-col justify-around relative border border-border/30 rounded-lg p-3 bg-slate-950/20 min-h-[220px]">
            {/* SVG Connector Wires */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 120,60 Q 200,90 120,130" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1.5" fill="none" strokeDasharray="3,3" />
              <path d="M 120,130 Q 180,180 120,220" stroke="rgba(167, 139, 250, 0.3)" strokeWidth="1.5" fill="none" />
            </svg>

            {[
              { id: "Users", fields: "id, email, role", color: "indigo" },
              { id: "Pipelines", fields: "id, userId, status", color: "purple" },
              { id: "AuditLogs", fields: "id, pipelineId, event", color: "teal" }
            ].map((node) => {
              const isActive = activeSchemaNode === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setActiveSchemaNode(isActive ? null : node.id)}
                  className={cn(
                    "w-40 z-10 rounded-lg border p-2 bg-card cursor-pointer transition-all duration-300 hover:scale-[1.02]",
                    isActive 
                      ? "border-indigo-500 shadow-md shadow-indigo-500/10" 
                      : "border-border/40 hover:border-border"
                  )}
                >
                  <div className="flex items-center justify-between border-b border-border/30 pb-1 mb-1">
                    <span className="text-[10px] font-bold font-mono text-foreground">{node.id}</span>
                    <span className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      node.color === "indigo" ? "bg-indigo-500" :
                      node.color === "purple" ? "bg-purple-500" : "bg-teal-500"
                    )} />
                  </div>
                  <p className="text-[9px] font-mono text-muted-foreground truncate">{node.fields}</p>
                </div>
              );
            })}
          </div>

          <p className="text-[10px] text-muted-foreground mt-3 text-center">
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
          transition={{ delay: 0.6 }}
          className="rounded-xl border border-border/40 bg-card p-5 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="h-4 w-4 text-indigo-400" />
              <h2 className="text-sm font-semibold text-foreground">AI Contract Generator</h2>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Submit a feature description to construct a structural AI Specification file.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Agent Strategy</label>
                <select
                  {...register("agentType")}
                  className="w-full rounded-lg border border-border/40 bg-card/50 px-3 py-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all"
                >
                  <option value="ui-builder">UI/UX Builder (Design spec)</option>
                  <option value="db-architect">Database Architect (Migration spec)</option>
                  <option value="agent-orchestrator">Agent Orchestrator (Workflow contract)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Feature Description</label>
                <textarea
                  {...register("prompt")}
                  placeholder="e.g. Build a secure user authentication panel with Clerk integration and visual loaders."
                  rows={3}
                  className={cn(
                    "w-full rounded-lg border bg-card/50 px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all",
                    errors.prompt ? "border-destructive/60 focus-visible:ring-destructive" : "border-border/40"
                  )}
                />
                {errors.prompt && (
                  <p className="text-[10px] text-destructive mt-1 flex items-center gap-0.5">
                    <AlertCircle className="h-3 w-3" />
                    {errors.prompt.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 font-semibold text-xs text-white disabled:opacity-50 cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-600/10 focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                {isSubmitting && <RefreshCw className="h-3.5 w-3.5 animate-spin" />}
                <span>Generate Spec Contract</span>
              </button>
            </form>
          </div>
        </motion.div>

        {/* Widget 4: Recent Activity Audit Logs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="rounded-xl border border-border/40 bg-card p-5 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-indigo-400" />
              <h2 className="text-sm font-semibold text-foreground">Recent Audit Logs</h2>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[260px] pr-1">
              {[
                { time: "2 mins ago", event: "Pipeline completed successfully", type: "success", info: "Lumina-Build-08" },
                { time: "15 mins ago", event: "Security scan completed: 0 threats", type: "security", info: "Aegis Audit" },
                { time: "1 hour ago", event: "Database relation updated", type: "db", info: "Add workspace table" },
                { time: "4 hours ago", event: "Deploy failure resolved", type: "warning", info: "Invalid build configuration" },
              ].map((log, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start justify-between rounded-lg border border-border/20 bg-slate-950/10 p-3 hover:bg-accent/10 transition-colors"
                >
                  <div className="flex gap-2.5">
                    {log.type === "success" && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />}
                    {log.type === "security" && <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />}
                    {log.type === "db" && <Database className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />}
                    {log.type === "warning" && <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />}
                    <div>
                      <p className="text-xs font-semibold text-foreground">{log.event}</p>
                      <p className="text-[10px] text-muted-foreground">{log.info}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground whitespace-nowrap font-medium">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex h-9 items-center justify-between rounded-lg border border-border/30 bg-slate-900/10 px-3 mt-4 text-xs">
            <span className="text-muted-foreground flex items-center gap-1">
              <Lock className="h-3 w-3 text-indigo-400" />
              <span>Pipeline Encryption</span>
            </span>
            <span className="font-semibold text-emerald-400">AES-256 Active</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
