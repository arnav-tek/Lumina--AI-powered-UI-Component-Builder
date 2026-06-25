"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Lock, 
  Check, 
  Sparkles, 
  Zap, 
  Palette, 
  Smartphone, 
  Code2, 
  Eye, 
  Rocket, 
  ChevronRight, 
  Menu, 
  X
} from "lucide-react";

// Mock component catalog data
const catalogItems = [
  {
    title: "Hero Section",
    desc: "SaaS-style hero with headline, subheading, and CTA buttons.",
    tag: "MARKETING",
    visual: (
      <div className="h-full bg-background-canvas/20 backdrop-blur-xs border-b border-white/5 p-4 flex flex-col items-center justify-center gap-3">
        <div className="w-full max-w-[120px] h-2 bg-surface-variant/30 rounded border border-white/5 border-dashed"></div>
        <div className="w-full max-w-[180px] h-4 bg-text-secondary/10 rounded"></div>
        <div className="w-full max-w-[200px] h-2 bg-surface-variant/30 rounded"></div>
        <div className="flex gap-2 mt-2">
          <div className="w-16 h-6 bg-primary-container/10 rounded-lg"></div>
          <div className="w-16 h-6 bg-surface-variant/20 rounded-lg"></div>
        </div>
      </div>
    )
  },
  {
    title: "Pricing Section",
    desc: "Three-tier pricing with popular badge and feature lists.",
    tag: "MARKETING",
    visual: (
      <div className="h-full bg-background-canvas/20 backdrop-blur-xs border-b border-white/5 p-4 flex items-end justify-center gap-2">
        <div className="w-12 h-20 bg-surface-variant/20 rounded-lg border border-white/5"></div>
        <div className="w-14 h-24 bg-primary-container/5 rounded-lg border border-primary-container/30 shadow-[0_0_15px_rgba(0,212,255,0.1)]"></div>
        <div className="w-12 h-20 bg-surface-variant/20 rounded-lg border border-white/5"></div>
      </div>
    )
  },
  {
    title: "Login Form",
    desc: "Clean login form with email/password and social auth.",
    tag: "AUTH",
    visual: (
      <div className="h-full bg-background-canvas/20 backdrop-blur-xs border-b border-white/5 p-4 flex items-center justify-center">
        <div className="w-32 h-36 bg-surface-card/40 backdrop-blur-md rounded-lg border border-white/5 flex flex-col items-center gap-3 p-3">
          <div className="w-8 h-8 rounded-full bg-text-secondary/10 mt-2"></div>
          <div className="w-full h-2 bg-text-secondary/5 rounded mt-2"></div>
          <div className="w-full h-2 bg-text-secondary/5 rounded"></div>
          <div className="w-full h-6 bg-secondary-container/20 rounded-lg mt-auto"></div>
        </div>
      </div>
    )
  },
  {
    title: "Dashboard Widget",
    desc: "Stats card with metrics, trend indicators, and mini chart.",
    tag: "DASHBOARD",
    visual: (
      <div className="h-full bg-background-canvas/20 backdrop-blur-xs border-b border-white/5 p-4 flex items-center justify-center gap-2">
        <div className="w-1/2 h-24 bg-surface-variant/20 rounded-lg border border-white/5 flex flex-col justify-end p-2">
          <div className="w-full h-12 bg-text-secondary/5 rounded-lg"></div>
        </div>
        <div className="w-1/2 h-24 bg-success/5 rounded-lg border border-success/20 flex flex-col justify-end p-2">
          <div className="w-full h-8 bg-success/10 rounded-lg"></div>
        </div>
      </div>
    )
  },
  {
    title: "Bento Grid",
    desc: "Modern bento grid layout with varied card sizes.",
    tag: "MARKETING",
    visual: (
      <div className="h-full bg-background-canvas/20 backdrop-blur-xs border-b border-white/5 p-4 grid grid-cols-3 gap-2">
        <div className="col-span-2 row-span-2 bg-surface-variant/20 rounded-lg border border-white/5"></div>
        <div className="col-span-1 bg-surface-variant/20 rounded-lg border border-white/5"></div>
        <div className="col-span-1 bg-surface-variant/20 rounded-lg border border-white/5"></div>
      </div>
    )
  },
  {
    title: "Feature List",
    desc: "Icon-driven feature grid with descriptions.",
    tag: "DASHBOARD",
    visual: (
      <div className="h-full bg-background-canvas/20 backdrop-blur-xs border-b border-white/5 p-4 flex flex-col gap-3 justify-center">
        <div className="flex items-center gap-3 w-full max-w-[200px] mx-auto bg-white/5 p-2 rounded-lg border border-white/10">
          <div className="w-6 h-6 rounded bg-text-secondary/10 flex-shrink-0"></div>
          <div className="w-full h-2 bg-text-secondary/5 rounded"></div>
        </div>
        <div className="flex items-center gap-3 w-full max-w-[200px] mx-auto bg-white/5 p-2 rounded-lg border border-white/10">
          <div className="w-6 h-6 rounded bg-text-secondary/10 flex-shrink-0"></div>
          <div className="w-full h-2 bg-text-secondary/5 rounded"></div>
        </div>
      </div>
    )
  }
];

export default function LandingPage() {
  const [activeCatalogTag, setActiveCatalogTag] = useState("ALL");
  const [pipelineStep, setPipelineStep] = useState("preview"); // describe | preview | ship
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoggedIn(localStorage.getItem("lumina_logged_in") === "true");
  }, []);

  const filteredCatalogItems = activeCatalogTag === "ALL" 
    ? catalogItems 
    : catalogItems.filter(item => item.tag === activeCatalogTag);

  return (
    <div className="bg-background-canvas text-text-primary font-body-base min-h-screen grid-bg relative selection:bg-primary-container selection:text-background-canvas overflow-x-hidden">
      
      {/* Top Navbar */}
      <nav className="fixed top-0 w-full h-[60px] z-50 glass-surface border-b border-border-base flex items-center justify-between px-6 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-tr from-primary-container to-secondary-container shadow-md shadow-primary-container/20">
            <Sparkles className="h-4.5 w-4.5 text-background-canvas" />
          </div>
          <span className="font-headline-md text-text-primary tracking-tight font-bold">Lumina</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="font-label-md text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container">Features</a>
          <a href="#pipeline" className="font-label-md text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container">Workflow</a>
          <a href="#templates" className="font-label-md text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container">Templates</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard" className="font-label-md bg-primary-container text-background-canvas px-4 py-1.5 rounded-lg hover:bg-primary-fixed-dim transition-all shadow-[0_0_15px_rgba(0,212,255,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container font-semibold">
                Open App
              </Link>
              <button 
                onClick={() => {
                  localStorage.removeItem("lumina_logged_in");
                  setIsLoggedIn(false);
                }} 
                className="font-label-md text-text-secondary hover:text-text-primary px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container cursor-pointer"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="font-label-md text-text-secondary hover:text-text-primary px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container">
                Log In
              </Link>
              <Link href="/signup" className="font-label-md bg-transparent border border-border-base text-text-primary px-3.5 py-1.5 rounded-lg hover:border-primary-container hover:text-primary-container transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container font-semibold">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex md:hidden h-8 w-8 items-center justify-center text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-[60px] left-0 w-full bg-[#0D1333]/95 backdrop-blur-xl border-b border-border-base p-6 flex flex-col gap-4 z-40"
          >
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-text-secondary hover:text-text-primary py-1"
            >
              Features
            </a>
            <a 
              href="#pipeline" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-text-secondary hover:text-text-primary py-1"
            >
              Workflow
            </a>
            <a 
              href="#templates" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-text-secondary hover:text-text-primary py-1"
            >
              Templates
            </a>
            <div className="h-px bg-border-base my-2" />
            <div className="flex flex-col gap-3">
              {isLoggedIn ? (
                <>
                  <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="text-center text-sm font-bold bg-primary-container text-background-canvas py-2.5 rounded-lg shadow-lg shadow-primary-container/20">
                    Open App
                  </Link>
                  <button 
                    onClick={() => {
                      localStorage.removeItem("lumina_logged_in");
                      setIsLoggedIn(false);
                      setMobileMenuOpen(false);
                    }} 
                    className="text-center text-sm font-medium text-text-secondary py-2 border border-transparent rounded-lg hover:bg-white/5 cursor-pointer text-left w-full block"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="text-center text-sm font-medium text-text-secondary py-2 border border-transparent rounded-lg hover:bg-white/5">
                    Log In
                  </Link>
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="text-center text-sm font-medium text-text-primary py-2 border border-border-base rounded-lg hover:border-primary-container font-semibold">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Main Container */}
      <main className="pt-[100px] pb-24 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto flex flex-col gap-24 relative z-10">
        
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center mt-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="flex items-center gap-2 border border-white/10 glass-surface rounded-full px-4 py-1.5 backdrop-blur-2xl"
          >
            <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
            <span className="font-label-sm text-text-secondary tracking-widest uppercase font-semibold">AI Engine Online — Lumina V1.0</span>
          </motion.div>

          <div className="max-w-3xl flex flex-col gap-3">
            <h1 className="font-kpi-value text-[42px] sm:text-[52px] md:text-[64px] leading-[1.05] text-text-primary tracking-tight font-extrabold">
              Build Beautiful Interfaces <span className="bg-gradient-to-r from-primary-container to-secondary-container text-gradient">at the Speed of Thought</span>
            </h1>
            <p className="font-body-base text-text-secondary max-w-xl mx-auto mt-2 opacity-85 leading-relaxed">
              The premium AI UI component generator that writes production-ready React and Tailwind code from simple prompts. Describe it, preview it, copy it, ship it.
            </p>
          </div>

          {/* Core App Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 80 }}
            className="w-full max-w-4xl mt-8 rounded-xl glass-surface overflow-hidden shadow-2xl shadow-black/80 border border-border-base"
          >
            <div className="h-9 bg-background-chrome/40 backdrop-blur-md border-b border-white/5 flex items-center px-4 justify-between">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-danger opacity-70"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-warning opacity-70"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-success opacity-70"></div>
              </div>
              <div className="flex items-center gap-2 text-text-secondary font-label-md bg-background-canvas/50 px-3 py-0.5 rounded-full border border-white/5">
                <Lock className="h-3 w-3" />
                <span>sandbox.tsx</span>
              </div>
              <div className="w-12"></div>
            </div>

            <div className="p-4 sm:p-8 flex flex-col md:flex-row gap-6 bg-background-canvas/20 items-center justify-center min-h-[300px]">
              
              {/* Hobby card */}
              <div className="glass-surface p-5 rounded-lg flex flex-col gap-3 w-full max-w-[240px] opacity-60 scale-95 border border-border-base">
                <span className="font-label-sm text-text-secondary uppercase">Hobby</span>
                <div className="font-kpi-value text-text-primary">$0</div>
                <div className="flex flex-col gap-2 mt-2">
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-success shrink-0" />
                    <span className="font-label-md text-text-secondary">1 project</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-success shrink-0" />
                    <span className="font-label-md text-text-secondary">Basic templates</span>
                  </div>
                </div>
              </div>

              {/* Pro card */}
              <div className="glass-surface p-6 rounded-lg flex flex-col gap-3 w-full max-w-[260px] shadow-[0_0_30px_rgba(0,212,255,0.15)] border-primary-container/30 relative z-10">
                <div className="absolute -top-3 right-4 bg-primary-container text-background-canvas font-label-sm px-2.5 py-0.5 rounded-lg uppercase font-extrabold tracking-wider">Popular</div>
                <span className="font-label-sm text-primary-container uppercase font-bold tracking-wider">Pro Plan</span>
                <div className="font-kpi-value text-text-primary">$19</div>
                <div className="flex flex-col gap-2 mt-2">
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-success shrink-0" />
                    <span className="font-label-md text-text-primary font-medium">Unlimited projects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-success shrink-0" />
                    <span className="font-label-md text-text-primary font-medium">Premium builder</span>
                  </div>
                </div>
                <button className="mt-4 w-full bg-primary-container text-background-canvas font-label-md py-2.5 rounded-lg font-bold hover:brightness-110 active:scale-[0.98] transition-all">Select Pro</button>
              </div>

              {/* Enterprise card */}
              <div className="glass-surface p-5 rounded-lg flex flex-col gap-3 w-full max-w-[240px] opacity-60 scale-95 border border-border-base">
                <span className="font-label-sm text-text-secondary uppercase">Enterprise</span>
                <div className="font-kpi-value text-text-primary">Custom</div>
                <div className="flex flex-col gap-2 mt-2">
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-success shrink-0" />
                    <span className="font-label-md text-text-secondary">Custom SLA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-success shrink-0" />
                    <span className="font-label-md text-text-secondary">Priority support</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Sandbox footer bar */}
            <div className="border-t border-white/5 bg-background-chrome/20 backdrop-blur-xl p-4 flex justify-between items-center">
              <div className="flex items-center gap-2 font-label-sm text-text-secondary">
                <Sparkles className="h-4 w-4 animate-pulse text-primary-container" />
                <span>Generating CSS structure...</span>
              </div>
              <div className="flex gap-2">
                <button className="bg-white/5 backdrop-blur-xs border border-white/10 px-3 py-1.5 rounded-lg font-label-md text-text-primary hover:text-primary-container transition-colors">Preview</button>
                <button className="bg-white/5 backdrop-blur-xs border border-white/10 px-3 py-1.5 rounded-lg font-label-md text-text-primary hover:text-primary-container transition-colors">&lt;/&gt; Code</button>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <Link href={isLoggedIn ? "/dashboard" : "/signup"} className="flex items-center gap-2 bg-primary-container text-background-canvas font-headline-sm px-6 py-3 rounded-lg hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,212,255,0.4)] active:scale-95 font-bold uppercase tracking-wider">
              <Rocket className="h-4.5 w-4.5" /> {isLoggedIn ? "Open Workspace" : "Try Workspace Free"}
            </Link>
            <a href="#templates" className="font-headline-sm text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5 py-2">
              Explore Templates <ChevronRight className="h-4.5 w-4.5" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-4 opacity-60">
            <div className="flex items-center gap-1.5 font-label-md text-text-primary">
              <Check className="h-4.5 w-4.5 text-success shrink-0" /> No Credit Card Required
            </div>
            <div className="flex items-center gap-1.5 font-label-md text-text-primary">
              <Check className="h-4.5 w-4.5 text-success shrink-0" /> Tailwind v4 Ready
            </div>
            <div className="flex items-center gap-1.5 font-label-md text-text-primary">
              <Check className="h-4.5 w-4.5 text-success shrink-0" /> Strict Accessibility
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="flex flex-col items-center gap-10 scroll-mt-24">
          <div className="text-center flex flex-col gap-2">
            <span className="font-label-sm text-primary-container tracking-widest uppercase font-bold">Engine Specifications</span>
            <h2 className="font-kpi-value text-text-primary">Everything you need to build faster</h2>
            <p className="font-body-base text-text-secondary max-w-2xl mx-auto opacity-80 leading-relaxed">
              Scaffold full components in seconds. Lumina generates industry-standard interfaces that match your design token configuration perfectly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            
            {/* Spec 1: compiler */}
            <div className="md:col-span-2 glass-surface rounded-lg p-6 glow-hover flex flex-col gap-4 border-border-base/50">
              <div className="w-10 h-10 rounded-lg bg-primary-container/10 flex items-center justify-center border border-primary-container/20">
                <Zap className="h-5 w-5 text-primary-container" />
              </div>
              <div>
                <h3 className="font-headline-md text-text-primary mb-1">Instant AI Compiling</h3>
                <p className="font-body-sm text-text-secondary leading-relaxed">Input descriptions in plain English. The compiler maps keywords, selects optimized structural foundations, and builds elements instantly.</p>
              </div>
              <div className="mt-4 md:mt-auto bg-slate-950/60 backdrop-blur-md rounded-lg border border-white/5 p-3.5 font-mono text-[10.5px] text-text-secondary leading-relaxed">
                <div className="flex gap-1.5 mb-2">
                  <div className="w-2 h-2 rounded-full bg-danger/55"></div>
                  <div className="w-2 h-2 rounded-full bg-warning/55"></div>
                  <div className="w-2 h-2 rounded-full bg-success/55"></div>
                </div>
                <span className="text-primary-container">&gt; lumina compile</span> &quot;pricing card with glow&quot;<br/>
                Analyzing intent... <span className="text-success">Done (12ms)</span><br/>
                Binding design tokens... <span className="text-success">Done (4ms)</span><br/>
                <span className="text-success">✓ Compilation successful. Code ready.</span>
              </div>
            </div>

            {/* Spec 2: pixel-perfect */}
            <div className="md:col-span-1 glass-surface rounded-lg p-6 glow-hover flex flex-col gap-4 border-border-base/50">
              <div className="w-10 h-10 rounded-lg bg-secondary-container/10 flex items-center justify-center border border-secondary-container/20">
                <Palette className="h-5 w-5 text-secondary-container" />
              </div>
              <div>
                <h3 className="font-headline-md text-text-primary mb-1">Pixel-Perfect Design</h3>
                <p className="font-body-sm text-text-secondary leading-relaxed">Designed around strict visual grids. Spacings, margins, shadows, and text hierarchies follow modern standard guidelines natively.</p>
              </div>
              <div className="mt-4 md:mt-auto flex items-center justify-center gap-3 p-4 bg-slate-950/40 backdrop-blur-md border border-white/5 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-primary-container shadow-lg shadow-primary-container/20"></div>
                <div className="w-8 h-8 rounded-full bg-secondary-container shadow-lg shadow-secondary-container/20"></div>
                <div className="w-8 h-8 rounded-full bg-surface-variant border border-white/10"></div>
              </div>
            </div>

            {/* Spec 3: responsive */}
            <div className="md:col-span-1 glass-surface rounded-lg p-6 glow-hover flex flex-col gap-4 border-border-base/50">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center border border-warning/20">
                <Smartphone className="h-5 w-5 text-warning" />
              </div>
              <div>
                <h3 className="font-headline-md text-text-primary mb-1">Liquid Responsive Layouts</h3>
                <p className="font-body-sm text-text-secondary leading-relaxed">Designed to adapt seamlessly. Grid columns, spacing paddings, and media styles scale from smartphones to desktop screens automatically.</p>
              </div>
              <div className="mt-4 md:mt-auto flex justify-between px-4 py-2 border-t border-white/5 font-label-sm text-text-secondary">
                <span>Mobile</span>
                <span className="text-primary-container border-b border-primary-container pb-0.5 font-bold">Tablet</span>
                <span>Desktop</span>
              </div>
            </div>

            {/* Spec 4: TypeScript */}
            <div className="md:col-span-2 glass-surface rounded-lg p-6 glow-hover flex flex-col gap-4 border-border-base/50">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center border border-success/20">
                <Code2 className="h-5 w-5 text-success" />
              </div>
              <div>
                <h3 className="font-headline-md text-text-primary mb-1">Production-Grade TypeScript</h3>
                <p className="font-body-sm text-text-secondary leading-relaxed">No bloated inline scripts or dirty loops. The generated code features typed React interfaces, clean layouts, and standard module exports.</p>
              </div>
              <div className="mt-4 md:mt-auto bg-slate-950/60 backdrop-blur-md rounded-lg border border-white/5 p-3.5 font-mono text-[10.5px] text-text-secondary leading-relaxed overflow-hidden">
                <span className="text-purple-400">interface</span> <span className="text-primary-container">Props</span> &#123;<br/>
                &nbsp;&nbsp;title: <span className="text-success">string</span>;<br/>
                &nbsp;&nbsp;items: <span className="text-success">string[]</span>;<br/>
                &#125;<br/>
                <span className="text-purple-400">export default function</span> FeatureGrid(&#123; title &#125;: Props) &#123;
              </div>
            </div>

          </div>
        </section>

        {/* Pipeline Section */}
        <section id="pipeline" className="flex flex-col items-center gap-10 scroll-mt-24">
          <div className="text-center flex flex-col gap-2">
            <span className="font-label-sm text-secondary-container tracking-widest uppercase font-bold">Operations Pipeline</span>
            <h2 className="font-kpi-value text-text-primary">How Lumina operates</h2>
            <p className="font-body-base text-text-secondary max-w-xl mx-auto opacity-80 leading-relaxed">Go from a simple text description to production-ready React code in three streamlined steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full max-w-5xl items-start">
            
            {/* Pipeline toggler list */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <div 
                onClick={() => setPipelineStep("describe")}
                className={`p-4 rounded-lg flex gap-3 transition-all cursor-pointer border ${pipelineStep === "describe" ? "border-primary-container/30 bg-primary-container/10 relative shadow-[0_0_20px_rgba(0,212,255,0.1)]" : "glass-surface border-white/5 opacity-60 hover:opacity-100"}`}
              >
                {pipelineStep === "describe" && <div className="absolute inset-y-0 left-0 w-1 bg-primary-container rounded-full"></div>}
                <Zap className={`h-5 w-5 shrink-0 ${pipelineStep === "describe" ? "text-primary-container" : "text-text-secondary"}`} />
                <div>
                  <h4 className={`font-headline-sm ${pipelineStep === "describe" ? "text-primary-container" : "text-text-primary"}`}>1. Describe</h4>
                  <p className="font-body-sm text-text-secondary mt-1">Define component structure in natural language.</p>
                </div>
              </div>

              <div 
                onClick={() => setPipelineStep("preview")}
                className={`p-4 rounded-lg flex gap-3 transition-all cursor-pointer border ${pipelineStep === "preview" ? "border-primary-container/30 bg-primary-container/10 relative shadow-[0_0_20px_rgba(0,212,255,0.1)]" : "glass-surface border-white/5 opacity-60 hover:opacity-100"}`}
              >
                {pipelineStep === "preview" && <div className="absolute inset-y-0 left-0 w-1 bg-primary-container rounded-full"></div>}
                <Eye className={`h-5 w-5 shrink-0 ${pipelineStep === "preview" ? "text-primary-container" : "text-text-secondary"}`} />
                <div>
                  <h4 className={`font-headline-sm ${pipelineStep === "preview" ? "text-primary-container" : "text-text-primary"}`}>2. Preview</h4>
                  <p className="font-body-sm text-text-secondary mt-1">Sandboxed live compiling. Toggle screen sizes and inspect styles.</p>
                </div>
              </div>

              <div 
                onClick={() => setPipelineStep("ship")}
                className={`p-4 rounded-lg flex gap-3 transition-all cursor-pointer border ${pipelineStep === "ship" ? "border-primary-container/30 bg-primary-container/10 relative shadow-[0_0_20px_rgba(0,212,255,0.1)]" : "glass-surface border-white/5 opacity-60 hover:opacity-100"}`}
              >
                {pipelineStep === "ship" && <div className="absolute inset-y-0 left-0 w-1 bg-primary-container rounded-full"></div>}
                <Rocket className={`h-5 w-5 shrink-0 ${pipelineStep === "ship" ? "text-primary-container" : "text-text-secondary"}`} />
                <div>
                  <h4 className={`font-headline-sm ${pipelineStep === "ship" ? "text-primary-container" : "text-text-primary"}`}>3. Ship</h4>
                  <p className="font-body-sm text-text-secondary mt-1">Zero-dependency code ready to paste.</p>
                </div>
              </div>
            </div>

            {/* Mock sandbox render based on step */}
            <div className="md:col-span-8 glass-surface rounded-xl overflow-hidden shadow-2xl border-white/10">
              <div className="h-8 bg-background-chrome/40 backdrop-blur-md border-b border-white/5 flex items-center px-4 justify-between">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-danger opacity-70"></div>
                  <div className="w-2 h-2 rounded-full bg-warning opacity-70"></div>
                  <div className="w-2 h-2 rounded-full bg-success opacity-70"></div>
                </div>
                <div className="font-label-sm text-text-secondary uppercase font-semibold">
                  {pipelineStep === "describe" && "Spec Compiler"}
                  {pipelineStep === "preview" && "Live Preview"}
                  {pipelineStep === "ship" && "Build Bundle"}
                </div>
                <div className="w-6"></div>
              </div>

              <div className="p-8 bg-background-canvas/10 flex items-center justify-center min-h-[300px]">
                {pipelineStep === "describe" && (
                  <div className="w-full max-w-md p-4 bg-slate-950/60 rounded-lg border border-white/5 font-mono text-xs text-text-secondary space-y-2">
                    <p className="text-primary-container">&gt; input prompt:</p>
                    <p className="text-text-primary italic">&quot;Create a sleek layout detailing user roles, with responsive tabs and blue accent outline styling...&quot;</p>
                    <p className="text-slate-500 mt-4">{"// Tokenizing keywords..."}</p>
                    <p className="text-success">✓ Mapped variables successfully: grid, tabs, active-glow.</p>
                  </div>
                )}

                {pipelineStep === "preview" && (
                  <div className="w-full max-w-lg flex flex-col gap-4">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <span className="font-label-sm text-text-secondary">Desktop view (1280px)</span>
                      <div className="flex items-center gap-1.5 text-primary-container font-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></span>
                        Live Sandbox
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 glass-surface bg-white/5 rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer">
                        <div className="absolute top-2 left-2 w-4 h-4 bg-primary-container/20 rounded flex items-center justify-center font-label-sm text-primary-container font-bold">1</div>
                        <div className="w-3/4 h-2 bg-surface-variant/40 rounded transition-all group-hover:w-full"></div>
                      </div>
                      <div className="h-24 glass-surface bg-white/5 rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer">
                        <div className="absolute top-2 left-2 w-4 h-4 bg-secondary-container/20 rounded flex items-center justify-center font-label-sm text-secondary-container font-bold">2</div>
                        <div className="w-1/2 h-2 bg-surface-variant/40 rounded transition-all group-hover:w-3/4"></div>
                      </div>
                      <div className="h-24 glass-surface bg-white/5 rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer">
                        <div className="absolute top-2 left-2 w-4 h-4 bg-success/20 rounded flex items-center justify-center font-label-sm text-success font-bold">3</div>
                        <div className="w-2/3 h-2 bg-surface-variant/40 rounded transition-all group-hover:w-full"></div>
                      </div>
                    </div>
                  </div>
                )}

                {pipelineStep === "ship" && (
                  <div className="w-full max-w-md p-4 bg-slate-950/60 rounded-lg border border-white/5 font-mono text-xs text-text-secondary space-y-1">
                    <p className="text-purple-400">export default function</p> <p className="text-primary-container inline">RolePanel()</p> &#123;<br/>
                    <p className="text-text-primary">&nbsp;&nbsp;return (</p>
                    <p className="text-slate-500">&nbsp;&nbsp;&nbsp;&nbsp;&lt;div className=&quot;glass-surface border-glow&quot;&gt;</p>
                    <p className="text-slate-500">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;h3 className=&quot;text-headline-md&quot;&gt;Workspace Settings&lt;/h3&gt;</p>
                    <p className="text-slate-500">&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;</p>
                    <p className="text-text-primary">&nbsp;&nbsp;);</p>
                    &#125;
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* Catalog Section */}
        <section id="templates" className="flex flex-col items-center gap-10 scroll-mt-24">
          <div className="text-center flex flex-col gap-2">
            <span className="font-label-sm text-text-secondary tracking-widest uppercase font-bold">Component Catalog</span>
            <h2 className="font-kpi-value text-text-primary">Ready-made templates</h2>
            <p className="font-body-base text-text-secondary max-w-xl mx-auto opacity-80 leading-relaxed">Choose from our pre-designed library or describe customization in the workspace sandbox.</p>
            
            {/* Filter buttons */}
            <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
              {["ALL", "MARKETING", "AUTH", "DASHBOARD"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveCatalogTag(tag)}
                  className={`font-label-sm px-3.5 py-1.5 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-primary-container ${activeCatalogTag === tag ? "bg-primary-container text-background-canvas font-bold shadow-md shadow-primary-container/20" : "text-text-secondary hover:text-text-primary hover:bg-white/5"}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {filteredCatalogItems.map((item) => (
              <motion.div 
                layout
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="glass-surface rounded-xl overflow-hidden group cursor-pointer border-white/5 hover:border-primary-container/30 transition-all shadow-xl hover:shadow-primary-container/5"
              >
                <div className="h-[160px] overflow-hidden">
                  {item.visual}
                </div>
                <div className="p-5 flex justify-between items-start gap-4">
                  <div className="overflow-hidden">
                    <h4 className="font-headline-sm text-text-primary group-hover:text-primary-container transition-colors truncate">{item.title}</h4>
                    <p className="font-body-sm text-text-secondary mt-1 line-clamp-2 leading-relaxed">{item.desc}</p>
                  </div>
                  <span className="font-label-sm bg-primary-container/5 text-primary-container px-2.5 py-0.5 rounded-lg border border-primary-container/20 font-bold uppercase text-[9.5px] shrink-0">
                    {item.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Infrastructure specifications */}
        <section className="flex flex-col items-center gap-8 mt-12">
          <div className="text-center flex flex-col gap-2">
            <span className="font-label-sm text-text-secondary tracking-widest uppercase font-bold">Infrastructure Specifications</span>
            <h2 className="font-kpi-value text-text-primary">Built on modern foundations</h2>
            <p className="font-body-base text-text-secondary max-w-xl mx-auto opacity-80 leading-relaxed">Integrating industry-standard libraries trusted by engineers at top tech companies.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
            {["React 19", "Next.js 15", "TypeScript", "Tailwind v4"].map((tech) => (
              <div key={tech} className="glass-surface rounded-lg flex items-center justify-center p-4 gap-2 opacity-70 hover:opacity-100 transition-all border-white/5 group hover:border-white/20">
                <span className="font-label-sm text-text-primary uppercase tracking-widest font-extrabold group-hover:text-primary-container transition-colors">
                  {tech}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom CTA Panel */}
          <div className="w-full max-w-4xl glass-surface rounded-3xl p-8 sm:p-12 mt-12 text-center flex flex-col items-center gap-6 shadow-2xl relative overflow-hidden border-white/10 group">
            <div className="absolute inset-0 bg-gradient-to-b from-primary-container/10 via-transparent to-transparent pointer-events-none group-hover:from-primary-container/15 transition-all"></div>
            <h2 className="font-kpi-value text-[28px] sm:text-[36px] md:text-[42px] leading-tight text-text-primary z-10 relative">
              Start building <span className="text-primary-container">beautiful interfaces</span><br/>
              <span className="text-secondary-container">at the speed of thought</span>
            </h2>
            <p className="font-body-base text-text-secondary max-w-md mx-auto z-10 relative opacity-80 leading-relaxed">
              Connect your ideas directly to high-fidelity, accessible UI code. Generate custom mockups, iterate layouts, and copy React templates instantly.
            </p>
            <Link href={isLoggedIn ? "/dashboard" : "/signup"} className="flex items-center gap-2 bg-primary-container text-background-canvas font-headline-sm px-8 py-3.5 rounded-lg hover:brightness-110 transition-all shadow-[0_0_30px_rgba(0,212,255,0.4)] z-10 relative mt-2 font-bold uppercase tracking-wide">
              <Rocket className="h-5 w-5" /> {isLoggedIn ? "Open Sandbox Workspace" : "Get Started Free"}
            </Link>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-background-canvas/60 backdrop-blur-2xl w-full py-12 border-t border-white/5 z-10 relative">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary-container" />
            <span className="font-headline-sm font-bold text-text-primary">Lumina AI</span>
          </div>
          <p className="font-label-sm text-text-secondary opacity-60">© 2026 Lumina AI. Designed for speed.</p>
          <div className="flex gap-6">
            <a href="#" className="font-label-sm text-text-secondary hover:text-primary-container transition-colors uppercase font-bold tracking-wider">GitHub</a>
            <a href="#" className="font-label-sm text-text-secondary hover:text-primary-container transition-colors uppercase font-bold tracking-wider">Twitter</a>
            <a href="#" className="font-label-sm text-text-secondary hover:text-primary-container transition-colors uppercase font-bold tracking-wider">Privacy</a>
            <a href="#" className="font-label-sm text-text-secondary hover:text-primary-container transition-colors uppercase font-bold tracking-wider">Terms</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
