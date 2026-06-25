"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  ShieldAlert, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Lock, 
  Key, 
  ListChecks,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SecurityIssue {
  id: string;
  severity: "high" | "medium" | "low";
  package: string;
  vuln: string;
  remedy: string;
}

export function SecurityView() {
  const [isScanning, setIsScanning] = React.useState(false);
  const [complianceScore, setComplianceScore] = React.useState(100);
  const [activeAlerts, setActiveAlerts] = React.useState<SecurityIssue[]>([]);
  const [scanHistory, setScanHistory] = React.useState<string[]>([
    "Security scan passed: 0 vulnerabilities found.",
    "OWASP checklist validation: 100% compliant."
  ]);

  const [checklist, setChecklist] = React.useState([
    { id: "c1", name: "CORS Configuration Allowed Origins Set", checked: true },
    { id: "c2", name: "CSRF & XSS Injection Protection Enabled", checked: true },
    { id: "c3", name: "Credentials Sanitation In Server Endpoint Headers", checked: true },
    { id: "c4", name: "SSL/TLS Connection Force-HTTPS Active", checked: true },
    { id: "c5", name: "Session Expiry Timeouts Configured", checked: true }
  ]);

  const handleRunSecurityScan = () => {
    setIsScanning(true);
    setActiveAlerts([]);
    setScanHistory(prev => [...prev, "[Aegis] Initializing threat scanner..."]);

    setTimeout(() => {
      setIsScanning(false);
      setComplianceScore(85);
      
      const newIssues: SecurityIssue[] = [
        {
          id: "sec-1",
          severity: "high",
          package: "eslint-config-next@16.2.9",
          vuln: "Potential prototype pollution vulnerability in sub-dependencies",
          remedy: "Upgrade package.json version to 16.2.10+"
        },
        {
          id: "sec-2",
          severity: "medium",
          package: "zod@4.4.3",
          vuln: "CWE-400: Uncontrolled Resource Consumption in parsing patterns",
          remedy: "Upgrade to zod@4.4.4"
        }
      ];

      setActiveAlerts(newIssues);
      setScanHistory(prev => [
        ...prev,
        "[Aegis] Scan finished. Found 2 issues (1 HIGH, 1 MEDIUM).",
        "[Aegis] Recommended: Upgrade dependencies immediately."
      ]);
    }, 1800);
  };

  const handleFixIssue = (id: string) => {
    setActiveAlerts(prev => prev.filter(issue => issue.id !== id));
    
    // Add success log
    const fixed = activeAlerts.find(i => i.id === id);
    if (fixed) {
      setScanHistory(prev => [
        ...prev,
        `[Aegis] Resolved issue for package: ${fixed.package}. Dependency updated.`
      ]);
    }

    // Recompute score
    if (activeAlerts.length <= 1) {
      setComplianceScore(100);
    }
  };

  const handleToggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, checked: !item.checked };
      }
      return item;
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Col 1: Security Shield KPI & Checklist (1 Span) */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-1 space-y-6"
      >
        {/* Compliance Meter */}
        <div className="bg-card border border-border/40 rounded-xl p-5 shadow-sm relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
          
          <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3">
            {complianceScore === 100 ? (
              <ShieldCheck className="h-8 w-8 text-emerald-400" />
            ) : (
              <ShieldAlert className="h-8 w-8 text-rose-400" />
            )}
          </div>

          <h2 className="text-sm font-semibold text-foreground">Compliance Guard</h2>
          <p className="text-[28px] font-bold text-foreground mt-1">{complianceScore}%</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            {complianceScore === 100 ? "System fully secure." : "vulnerabilities found."}
          </p>

          <button
            onClick={handleRunSecurityScan}
            disabled={isScanning}
            className="w-full mt-4 h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 font-semibold text-xs text-white transition-all shadow-md shadow-indigo-600/15 disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {isScanning ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Activity className="h-3.5 w-3.5" />
            )}
            <span>{isScanning ? "Running Audit..." : "Trigger Security Audit"}</span>
          </button>
        </div>

        {/* OWASP Checklist */}
        <div className="bg-card border border-border/40 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <ListChecks className="h-4 w-4 text-indigo-400" />
            <h2 className="text-sm font-semibold text-foreground font-sans">Compliance Checklist</h2>
          </div>

          <div className="space-y-3">
            {checklist.map(item => (
              <div 
                key={item.id} 
                onClick={() => handleToggleChecklist(item.id)}
                className="flex items-center gap-3 cursor-pointer select-none group"
              >
                <div className={cn(
                  "h-4 w-4 shrink-0 rounded border flex items-center justify-center transition-colors",
                  item.checked 
                    ? "bg-indigo-600 border-indigo-500 text-white" 
                    : "border-border/60 group-hover:border-indigo-500/50"
                )}>
                  {item.checked && <CheckCircle2 className="h-3.5 w-3.5 text-white" />}
                </div>
                <span className={cn(
                  "text-[11px] font-medium leading-none",
                  item.checked ? "text-slate-300 line-through decoration-slate-600" : "text-slate-400 group-hover:text-slate-200"
                )}>
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Col 2 & 3: Active Threats & Audit log (2 Spans) */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Threat Vulnerabilities Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border/40 rounded-xl p-5 shadow-sm flex-1 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-border/40 pb-3">
              <Lock className="h-5 w-5 text-indigo-400" />
              <h2 className="text-sm font-bold text-foreground">Active Threat Advisories</h2>
            </div>

            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {activeAlerts.map(alert => (
                <div 
                  key={alert.id}
                  className="flex items-start justify-between rounded-lg border border-border/30 bg-slate-950/20 p-3 hover:bg-accent/10 transition-colors"
                >
                  <div className="flex gap-2.5">
                    <AlertTriangle className={cn(
                      "h-4 w-4 shrink-0 mt-0.5",
                      alert.severity === "high" ? "text-rose-400 animate-pulse" : "text-amber-400"
                    )} />
                    <div>
                      <p className="text-xs font-bold text-foreground">{alert.package}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{alert.vuln}</p>
                      <p className="text-[9px] text-indigo-400 font-medium mt-1 font-mono">Remedy: {alert.remedy}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleFixIssue(alert.id)}
                    className="text-[9px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-2 py-1 rounded shadow cursor-pointer transition-colors"
                  >
                    Auto Fix
                  </button>
                </div>
              ))}
              {activeAlerts.length === 0 && !isScanning && (
                <div className="text-center py-8">
                  <CheckCircle2 className="h-8 w-8 text-emerald-400 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-200">0 Vulnerabilities Detected</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Your dependencies are sanitized and secure.</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex h-9 items-center justify-between rounded-lg border border-border/20 bg-slate-900/10 px-3 mt-4 text-xs">
            <span className="text-muted-foreground flex items-center gap-1.5 font-sans">
              <Key className="h-3.5 w-3.5 text-indigo-400" />
              <span>Aegis Shield Key</span>
            </span>
            <span className="font-semibold text-emerald-400 font-mono">AES-GCM-256 Active</span>
          </div>
        </motion.div>

        {/* Scan Log output */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-950 border border-border/40 rounded-xl flex flex-col overflow-hidden h-48"
        >
          <div className="flex h-10 items-center justify-between px-4 border-b border-border/40 bg-slate-950">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Scan Logs</span>
          </div>

          <div className="flex-1 p-4 font-mono text-[10px] overflow-y-auto space-y-1 text-slate-400">
            {scanHistory.map((log, idx) => (
              <div key={idx} className={cn(
                "whitespace-pre-wrap",
                log.startsWith("[Aegis]") ? "text-indigo-400" : "text-slate-300"
              )}>
                {log}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
