export interface CompiledComponent {
  id: string;
  name: string;
  code: string;
  previewType: "button" | "card" | "login" | "default";
}

const templates = {
  button: {
    name: "GlowButton.tsx",
    code: `import React from 'react';\n\nexport default function GlowButton() {\n  return (\n    <button className="relative group px-8 py-3.5 bg-slate-950 border border-white/10 rounded-lg text-white font-bold transition-all hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:scale-105 active:scale-95 duration-300">\n      <span className="relative z-10 uppercase tracking-wider text-xs">Initialize System</span>\n    </button>\n  );\n}`,
    previewType: "button" as const
  },
  card: {
    name: "TelemetryCard.tsx",
    code: `import React from 'react';\nimport { Sparkles } from 'lucide-react';\n\nexport default function TelemetryCard() {\n  return (\n    <div className="glass-surface p-6 rounded-lg border border-cyan-400/20 max-w-sm flex flex-col gap-4 text-center">\n      <div className="text-cyan-400 font-bold text-xs uppercase tracking-widest">Telemetry Node</div>\n      <h2 className="text-xl font-bold text-slate-200">System Overload Detected</h2>\n      <p className="text-xs text-slate-400">All reactor cooling pumps running at 115% throttle capacity.</p>\n    </div>\n  );\n}`,
    previewType: "card" as const
  },
  login: {
    name: "MicroLoginForm.tsx",
    code: `import React from 'react';\n\nexport default function MicroLoginForm() {\n  return (\n    <div className="p-6 rounded-lg border border-slate-800 bg-slate-900/60 max-w-xs w-full flex flex-col gap-3">\n      <input type="email" placeholder="name@company.com" className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs" />\n      <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs" />\n      <button className="w-full bg-cyan-400 text-black py-2 rounded text-xs font-bold">Sign In</button>\n    </div>\n  );\n}`,
    previewType: "login" as const
  },
  default: {
    name: "EngineStatus.tsx",
    code: `import React from 'react';\n\nexport default function EngineStatus() {\n  return (\n    <div className="p-8 rounded-lg border border-slate-800 bg-slate-900/40 text-center">\n      <p className="text-sm font-medium text-slate-300">Lumina AI V1.0 Console</p>\n      <p className="text-xs text-slate-500 mt-1">Ready for input prompts.</p>\n    </div>\n  );\n}`,
    previewType: "default" as const
  }
};

/**
 * Compiles a natural language prompt into structured code formats.
 * Designed to easily support replacement with actual OpenAI/Gemini/Anthropic API providers.
 */
export async function compilePrompt(prompt: string): Promise<CompiledComponent> {
  // Simulate network latency of AI generation
  await new Promise((resolve) => setTimeout(resolve, 800));

  const input = prompt.toLowerCase();
  
  if (input.includes("button") || input.includes("click") || input.includes("cta")) {
    return {
      id: `comp-${Date.now()}`,
      ...templates.button
    };
  }
  
  if (input.includes("pricing") || input.includes("card") || input.includes("telemetry") || input.includes("kpi")) {
    return {
      id: `comp-${Date.now()}`,
      ...templates.card
    };
  }
  
  if (input.includes("login") || input.includes("auth") || input.includes("form")) {
    return {
      id: `comp-${Date.now()}`,
      ...templates.login
    };
  }

  return {
    id: `comp-${Date.now()}`,
    ...templates.default
  };
}
