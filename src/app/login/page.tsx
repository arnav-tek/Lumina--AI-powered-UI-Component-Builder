"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  Sparkles,
  AlertCircle,
  Loader2
} from "lucide-react";

// Form Schema validation using Zod
const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Mouse move tracker for glow parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setIsHovering(true);
      const x = e.clientX - 200;
      const y = e.clientY - 200;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    console.log("Authenticating user:", data.email);
    // Simulate API authentication call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    localStorage.setItem("lumina_logged_in", "true");
    setLoading(false);
    
    // Redirect to dashboard page
    router.push("/dashboard");
  };

  return (
    <div className="bg-background-canvas text-on-surface font-body-base min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container relative overflow-hidden">
      
      {/* Subtle Technical Grid Background */}
      <div className="fixed inset-0 technical-grid pointer-events-none opacity-40"></div>

      {/* Floating Ambient Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary-container/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary-container/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Interactive Mouse Follow Glow */}
      <div 
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-primary-container/5 blur-[100px] rounded-full pointer-events-none z-0 transition-opacity duration-500 ease-out"
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          opacity: isHovering ? 1 : 0
        }}
      />

      {/* Navigation (TopNavBar) */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center h-[60px] px-6 sm:px-8 bg-background-canvas/80 backdrop-blur-2xl border-b border-border-base">
        <Link href="/" className="flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-primary-container rounded">
          <Sparkles className="h-5 w-5 text-primary-container" />
          <span className="text-headline-md font-headline-md font-bold text-primary">Lumina</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#features" className="text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary-container rounded">Features</Link>
          <Link href="/#pipeline" className="text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary-container rounded">Workflow</Link>
          <Link href="/#templates" className="text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary-container rounded">Templates</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/signup" className="bg-primary-container text-background-canvas px-6 py-2 rounded-lg font-label-md text-label-md font-bold active:scale-95 transition-all glow-cyan focus-visible:ring-2 focus-visible:ring-primary-container">
            Sign Up
          </Link>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center pt-[60px] px-6 relative z-10">
        
        {/* Login Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="w-full max-w-md p-8 rounded-xl bg-surface-card/30 backdrop-blur-2xl refractive-border border border-border-base shadow-2xl"
        >
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary-container/10 border border-primary-container/20 flex items-center justify-center mb-4">
              <Lock className="h-6 w-6 text-primary-container" />
            </div>
            <h1 className="text-headline-md font-headline-md text-text-primary mb-1">Welcome back</h1>
            <p className="text-body-sm font-body-sm text-text-secondary">Enter your credentials to access Lumina</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            {/* Email Address */}
            <div className="space-y-2">
              <label className="block text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-outline-variant group-focus-within:text-primary-container transition-colors" />
                <input 
                  type="email"
                  placeholder="name@company.com"
                  {...register("email")}
                  className={`w-full bg-background-canvas border ${errors.email ? "border-danger" : "border-border-base"} rounded-lg py-3 pl-10 pr-4 text-body-base text-text-primary focus:outline-none transition-all focus:border-primary-container focus:ring-1 focus:ring-primary-container placeholder:text-outline-variant focus-visible:outline-none`}
                />
              </div>
              {errors.email && (
                <p className="text-[11px] text-danger flex items-center gap-1 mt-1">
                  <AlertCircle className="h-3 w-3 shrink-0" />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">Password</label>
                <a className="text-label-sm font-label-sm text-primary-container hover:text-primary transition-colors" href="#">Forgot password?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-outline-variant group-focus-within:text-primary-container transition-colors" />
                <input 
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                  className={`w-full bg-background-canvas border ${errors.password ? "border-danger" : "border-border-base"} rounded-lg py-3 pl-10 pr-4 text-body-base text-text-primary focus:outline-none transition-all focus:border-primary-container focus:ring-1 focus:ring-primary-container placeholder:text-outline-variant focus-visible:outline-none`}
                />
              </div>
              {errors.password && (
                <p className="text-[11px] text-danger flex items-center gap-1 mt-1">
                  <AlertCircle className="h-3 w-3 shrink-0" />
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary-container text-background-canvas py-3 rounded-lg font-headline-sm text-headline-sm font-bold active:scale-[0.98] transition-all glow-cyan hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary-container"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </>
              )}
            </button>
          </form>

          {/* Separator */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-base"></div>
            </div>
            <div className="relative flex justify-center text-label-sm font-label-sm">
              <span className="px-3.5 bg-background-chrome text-outline-variant uppercase tracking-wider">Or continue with</span>
            </div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => onSubmit({ email: "demo@github.com", password: "oauth-pass-mock" })}
              className="flex items-center justify-center gap-2 py-2.5 px-4 border border-border-base rounded-lg text-label-md font-label-md text-text-primary hover:bg-surface-hover transition-colors group active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary-container"
            >
              <svg className="w-4.5 h-4.5 text-text-primary shrink-0 fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.24 2.874.118 3.176.77.84 1.235 1.91 1.235 3.22 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </button>
            <button 
              onClick={() => onSubmit({ email: "demo@google.com", password: "oauth-pass-mock" })}
              className="flex items-center justify-center gap-2 py-2.5 px-4 border border-border-base rounded-lg text-label-md font-label-md text-text-primary hover:bg-surface-hover transition-colors group active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary-container"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              <span>Google</span>
            </button>
          </div>

          <p className="mt-8 text-center text-body-sm font-body-sm text-text-secondary">
            Don&apos;t have an account?{" "}
            <Link className="text-primary-container font-semibold hover:underline" href="/signup">
              Request Access
            </Link>
          </p>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 px-6 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-background-canvas border-t border-border-base relative z-10 opacity-70">
        <div className="flex items-center gap-2">
          <span className="text-body-base font-bold text-on-surface">Lumina</span>
          <span className="text-label-sm font-label-sm text-outline-variant font-medium">v1.4.2</span>
        </div>
        <p className="text-body-sm font-body-sm text-on-surface-variant font-label-sm">© 2026 Lumina. Built for the modern web.</p>
        <div className="flex gap-6">
          <Link className="text-on-surface-variant text-label-sm font-label-sm hover:text-primary transition-colors" href="/#features">Features</Link>
          <Link className="text-on-surface-variant text-label-sm font-label-sm hover:text-primary transition-colors" href="/#pipeline">Workflow</Link>
          <Link className="text-on-surface-variant text-label-sm font-label-sm hover:text-primary transition-colors" href="/#templates">Templates</Link>
        </div>
      </footer>

    </div>
  );
}
