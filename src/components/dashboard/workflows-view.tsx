"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  GitBranch, 
  Play, 
  RotateCw, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Plus, 
  Terminal,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PipelineStep {
  name: string;
  status: "idle" | "running" | "success" | "failed";
  duration?: number;
}

interface Workflow {
  id: string;
  name: string;
  trigger: string;
  status: "idle" | "running" | "success" | "failed";
  steps: PipelineStep[];
  lastRun: string;
}

export function WorkflowsView() {
  const [workflows, setWorkflows] = React.useState<Workflow[]>([
    {
      id: "wf-1",
      name: "Production Deploy Pipeline",
      trigger: "Git Push to main",
      status: "success",
      lastRun: "10 mins ago",
      steps: [
        { name: "Git Checkout", status: "success", duration: 1.2 },
        { name: "Lint & Build Check", status: "success", duration: 14.5 },
        { name: "Unit Tests Execution", status: "success", duration: 8.9 },
        { name: "Security Audit Scan", status: "success", duration: 6.4 },
        { name: "Deploy to Vercel Staging", status: "success", duration: 25.1 }
      ]
    },
    {
      id: "wf-2",
      name: "Weekly Security Compliance Scan",
      trigger: "Cron: Sunday 12:00 AM",
      status: "idle",
      lastRun: "4 days ago",
      steps: [
        { name: "Checkout Code base", status: "idle" },
        { name: "Dependency Scan (Snyk)", status: "idle" },
        { name: "Credential Audit", status: "idle" },
        { name: "Compile Threat Model", status: "idle" }
      ]
    },
    {
      id: "wf-3",
      name: "Dev Feature Branch Checker",
      trigger: "Pull Request Creation",
      status: "failed",
      lastRun: "4 hours ago",
      steps: [
        { name: "Git Checkout", status: "success", duration: 1.1 },
        { name: "Lint Check", status: "failed", duration: 4.2 },
        { name: "Type Checker Pass", status: "idle" },
        { name: "Deploy Sandbox App", status: "idle" }
      ]
    }
  ]);

  const [selectedWorkflowId, setSelectedWorkflowId] = React.useState<string>("wf-1");
  const [activeLogs, setActiveLogs] = React.useState<string[]>([
    "[System] Pipeline initialized successfully.",
    "[Info] Select a pipeline on the left and click 'Trigger Pipeline' to run."
  ]);

  const selectedWorkflow = workflows.find(w => w.id === selectedWorkflowId);

  const handleRunPipeline = async () => {
    if (!selectedWorkflow) return;
    
    // Set workflow to running
    setWorkflows(prev => prev.map(w => {
      if (w.id === selectedWorkflowId) {
        return {
          ...w,
          status: "running",
          steps: w.steps.map(s => ({ ...s, status: "idle", duration: undefined }))
        };
      }
      return w;
    }));
    
    setActiveLogs([
      `[Pipeline] Starting execution for: ${selectedWorkflow.name}`,
      `[Pipeline] Triggered by: ${selectedWorkflow.trigger}`,
      `[Compiler] Preparing execution environment...`
    ]);

    // Loop through steps and execute sequentially
    for (let i = 0; i < selectedWorkflow.steps.length; i++) {
      // Update step status to running
      setWorkflows(prev => prev.map(w => {
        if (w.id === selectedWorkflowId) {
          const nextSteps = [...w.steps];
          nextSteps[i] = { ...nextSteps[i], status: "running" };
          return { ...w, steps: nextSteps };
        }
        return w;
      }));

      const stepName = selectedWorkflow.steps[i].name;
      setActiveLogs(prev => [...prev, `[Runner] Executing: ${stepName}...`]);

      // Simulate step duration
      await new Promise(resolve => setTimeout(resolve, 1200));

      const duration = parseFloat((Math.random() * 5 + 2).toFixed(1));
      
      // Update step status to success
      setWorkflows(prev => prev.map(w => {
        if (w.id === selectedWorkflowId) {
          const nextSteps = [...w.steps];
          nextSteps[i] = { ...nextSteps[i], status: "success", duration };
          return { ...w, steps: nextSteps };
        }
        return w;
      }));

      setActiveLogs(prev => [...prev, `[Runner] ✓ ${stepName} completed in ${duration}s.`]);
    }

    setWorkflows(prev => prev.map(w => {
      if (w.id === selectedWorkflowId) {
        return { ...w, status: "success", lastRun: "Just now" };
      }
      return w;
    }));

    setActiveLogs(prev => [
      ...prev,
      `[Pipeline] ✓ Execution completed successfully. All checkmarks green.`,
      `[System] Vercel URL: https://lumina-staging.vercel.app`
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Col 1: Pipelines List Card (1 Span) */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-1 bg-card border border-border/40 rounded-xl p-5 shadow-sm flex flex-col justify-between"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-indigo-400" />
              <h2 className="text-sm font-semibold text-foreground">Pipelines</h2>
            </div>
            <button className="h-6 w-6 flex items-center justify-center rounded-md border border-border/40 hover:bg-accent text-slate-400 hover:text-foreground transition-all">
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {workflows.map(wf => (
              <div
                key={wf.id}
                onClick={() => setSelectedWorkflowId(wf.id)}
                className={cn(
                  "p-3 rounded-xl border cursor-pointer transition-all hover:scale-[1.01] flex flex-col gap-2",
                  selectedWorkflowId === wf.id
                    ? "bg-indigo-500/5 border-indigo-500"
                    : "border-border/40 hover:border-border"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-200 truncate">{wf.name}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{wf.trigger}</p>
                  </div>
                  <span className={cn(
                    "text-[8px] font-bold uppercase px-2 py-0.5 rounded-full border shrink-0",
                    wf.status === "success" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" :
                    wf.status === "failed" ? "text-rose-400 bg-rose-500/10 border-rose-500/20" :
                    wf.status === "running" ? "text-indigo-400 bg-indigo-500/10 border-indigo-500/20 animate-pulse" :
                    "text-slate-500 bg-slate-500/5 border-slate-500/15"
                  )}>
                    {wf.status}
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-border/10 pt-2 text-[9px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>Ran {wf.lastRun}</span>
                  </span>
                  <span>{wf.steps.length} Steps</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-border/40 pt-4">
          <div className="flex items-center justify-between rounded-lg bg-slate-900/40 p-3 border border-border/20">
            <div>
              <p className="text-[10px] font-bold text-slate-300">Continuous Integration</p>
              <p className="text-[9px] text-slate-500">Auto-deploy hooks set</p>
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/25" />
          </div>
        </div>
      </motion.div>

      {/* Col 2 & 3: Visual Flow & Output Logs (2 Spans) */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {selectedWorkflow && (
          <>
            {/* Visual Node Flow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border/40 rounded-xl p-5 shadow-sm flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />

              <div className="flex items-center justify-between border-b border-border/40 pb-3 z-10">
                <div className="overflow-hidden">
                  <h2 className="text-sm font-bold text-foreground truncate">{selectedWorkflow.name}</h2>
                  <p className="text-[10px] text-muted-foreground truncate">{selectedWorkflow.trigger}</p>
                </div>
                <button
                  onClick={handleRunPipeline}
                  disabled={selectedWorkflow.status === "running"}
                  className="flex items-center gap-1.5 rounded bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white shadow-md shadow-indigo-600/15 disabled:opacity-50 transition-all cursor-pointer z-10"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Trigger Pipeline</span>
                </button>
              </div>

              {/* Steps Connection Render */}
              <div className="flex flex-col md:flex-row items-center justify-around gap-4 py-6 z-10 overflow-x-auto">
                {selectedWorkflow.steps.map((step, idx) => (
                  <React.Fragment key={step.name}>
                    <div className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border bg-card p-3 w-40 text-center shadow-lg relative group transition-all duration-300",
                      step.status === "success" ? "border-emerald-500/40 shadow-emerald-500/5 bg-emerald-500/5" :
                      step.status === "failed" ? "border-rose-500/40 shadow-rose-500/5 bg-rose-500/5" :
                      step.status === "running" ? "border-indigo-500 shadow-lg shadow-indigo-500/10" :
                      "border-border/40"
                    )}>
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 border border-border/30">
                        {step.status === "success" && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                        {step.status === "failed" && <AlertCircle className="h-4 w-4 text-rose-400" />}
                        {step.status === "running" && <RotateCw className="h-4 w-4 text-indigo-400 animate-spin" />}
                        {step.status === "idle" && <Clock className="h-4 w-4 text-slate-500" />}
                      </div>

                      <div className="overflow-hidden w-full">
                        <p className="text-[10px] font-bold text-foreground truncate">{step.name}</p>
                        {step.duration && (
                          <p className="text-[9px] text-muted-foreground font-mono mt-0.5">{step.duration}s</p>
                        )}
                      </div>
                    </div>
                    {idx < selectedWorkflow.steps.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-slate-600 hidden md:block shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>

            {/* Run Console Logs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-950 border border-border/40 rounded-xl flex flex-col overflow-hidden h-56"
            >
              <div className="flex h-10 items-center justify-between px-4 border-b border-border/40 bg-slate-950">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Execution Logs</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => setActiveLogs([])}
                    className="text-[9px] font-bold text-slate-500 hover:text-slate-300 px-2 py-0.5 rounded border border-border/30 hover:bg-slate-800 transition-colors"
                  >
                    Clear Log
                  </button>
                </div>
              </div>

              <div className="flex-1 p-4 font-mono text-[10px] overflow-y-auto space-y-1 text-slate-400">
                {activeLogs.map((log, idx) => (
                  <div key={idx} className={cn(
                    "whitespace-pre-wrap",
                    log.startsWith("[System]") ? "text-slate-500" :
                    log.startsWith("[Pipeline]") ? "text-indigo-400" :
                    log.includes("✓") ? "text-emerald-400" : "text-slate-300"
                  )}>
                    {log}
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
