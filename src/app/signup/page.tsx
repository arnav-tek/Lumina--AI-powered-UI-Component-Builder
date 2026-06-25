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
  User, 
  ArrowRight, 
  AlertCircle,
  Loader2
} from "lucide-react";

// Form Schema validation using Zod
const signupSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  tos: z.boolean().refine(val => val === true, "You must agree to the Terms and Privacy Policy"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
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
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      tos: false
    }
  });

  const onSubmit = async (data: SignupFormValues) => {
    setLoading(true);
    console.log("Registering user:", data.email);
    // Simulate API registration call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    localStorage.setItem("lumina_logged_in", "true");
    setLoading(false);
    
    // Redirect to dashboard page
    router.push("/dashboard");
  };

  return (
    <div className="bg-background-canvas text-on-surface font-body-base min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container relative overflow-hidden">
      
      {/* Subtle Technical Grid Background */}
      <div className="fixed inset-0 technical-grid pointer-events-none opacity-[0.15]"></div>

      {/* Floating Ambient Glows */}
      <div className="fixed top-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary-container/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary-container/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Interactive Mouse Follow Glow */}
      <div 
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-primary-container/5 blur-[100px] rounded-full pointer-events-none z-0 transition-opacity duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          opacity: isHovering ? 1 : 0
        }}
      />

      {/* Header NavBar */}
      <header className="fixed top-0 left-0 w-full h-[60px] px-6 sm:px-8 md:px-24 flex items-center justify-between z-50">
        <Link href="/" className="flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-primary-container rounded">
          <span className="text-headline-md font-headline-md font-bold text-primary">Lumina</span>
        </Link>
        <Link className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary-container rounded" href="/">
          Back to Home
        </Link>
      </header>

      {/* Main Content Canvas */}
      <main className="relative min-h-screen flex items-center justify-center pt-[60px] px-6 pb-20 z-10">
        <div className="w-full max-w-md space-y-8">
          
          {/* Header text */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-variant/40 rounded-full border border-outline-variant/30 text-label-sm font-label-sm text-primary uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container glow-cyan animate-pulse"></span>
              ENGINE V1.0 ACCESS
            </div>
            <h1 className="text-[32px] md:text-[40px] leading-tight font-extrabold text-on-surface tracking-tight">
              Start building at the <span className="text-primary-container">speed of thought</span>
            </h1>
            <p className="text-body-sm font-body-sm text-on-surface-variant max-w-[320px] mx-auto">
              Join 25,000+ engineers building production-ready UIs in seconds.
            </p>
          </div>

          {/* Registration Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="refractive-border bg-background-canvas/30 backdrop-blur-2xl rounded-lg p-8 space-y-6 shadow-2xl"
          >
            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => onSubmit({ name: "Demo User", email: "demo@github.com", password: "oauth-pass-mock", tos: true })}
                className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border-base rounded-lg text-label-md font-label-md text-on-surface hover:border-primary-container hover:text-primary-container transition-all group active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary-container"
              >
                <svg className="w-4.5 h-4.5 text-on-surface shrink-0 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.24 2.874.118 3.176.77.84 1.235 1.91 1.235 3.22 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </button>
              <button 
                onClick={() => onSubmit({ name: "Demo User", email: "demo@google.com", password: "oauth-pass-mock", tos: true })}
                className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border-base rounded-lg text-label-md font-label-md text-on-surface hover:border-primary-container hover:text-primary-container transition-all group active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary-container"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.288 1.288-3.312 2.696-6.84 2.696-5.52 0-9.84-4.48-9.84-10s4.32-10 9.84-10c3.12 0 5.376 1.232 7.056 2.88l2.328-2.328C18.664 1.64 15.864 0 12.48 0 6.48 0 1.608 4.872 1.608 10.88s4.872 10.88 10.872 10.88c3.24 0 5.712-1.072 7.632-3.072 2.016-2.016 2.656-4.872 2.656-7.184 0-.68-.048-1.32-.144-1.96H12.48z" fill="currentColor"></path>
                </svg>
                <span>Google</span>
              </button>
            </div>

            <div className="flex items-center gap-4 py-2">
              <div className="h-px flex-1 bg-border-base"></div>
              <span className="text-label-sm font-label-sm text-outline uppercase tracking-widest">or continue with email</span>
              <div className="h-px flex-1 bg-border-base"></div>
            </div>

            {/* Email form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-label-sm font-label-sm text-on-surface-variant block uppercase tracking-wider" htmlFor="name">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-outline group-focus-within:text-primary-container transition-colors duration-200" />
                  <input 
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    {...register("name")}
                    className={`w-full bg-background-canvas/50 border ${errors.name ? "border-danger" : "border-border-base"} rounded-lg py-2.5 pl-10 pr-4 text-body-base font-body-base text-on-surface placeholder:text-outline/50 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container/20 transition-all duration-200 focus-visible:outline-none`}
                  />
                </div>
                {errors.name && (
                  <p className="text-[11px] text-danger flex items-center gap-1 mt-1">
                    <AlertCircle className="h-3 w-3 shrink-0" />
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-label-sm font-label-sm text-on-surface-variant block uppercase tracking-wider" htmlFor="email">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-outline group-focus-within:text-primary-container transition-colors duration-200" />
                  <input 
                    type="email"
                    id="email"
                    placeholder="john@company.com"
                    {...register("email")}
                    className={`w-full bg-background-canvas/50 border ${errors.email ? "border-danger" : "border-border-base"} rounded-lg py-2.5 pl-10 pr-4 text-body-base font-body-base text-on-surface placeholder:text-outline/50 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container/20 transition-all duration-200 focus-visible:outline-none`}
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
              <div className="space-y-1.5">
                <label className="text-label-sm font-label-sm text-on-surface-variant block uppercase tracking-wider" htmlFor="password">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-outline group-focus-within:text-primary-container transition-colors duration-200" />
                  <input 
                    type="password"
                    id="password"
                    placeholder="••••••••"
                    {...register("password")}
                    className={`w-full bg-background-canvas/50 border ${errors.password ? "border-danger" : "border-border-base"} rounded-lg py-2.5 pl-10 pr-4 text-body-base font-body-base text-on-surface placeholder:text-outline/50 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container/20 transition-all duration-200 focus-visible:outline-none`}
                  />
                </div>
                {errors.password && (
                  <p className="text-[11px] text-danger flex items-center gap-1 mt-1">
                    <AlertCircle className="h-3 w-3 shrink-0" />
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Accept TOS */}
              <div className="space-y-1.5">
                <div className="flex items-start gap-3 py-2">
                  <input 
                    type="checkbox"
                    id="tos"
                    {...register("tos")}
                    className="mt-1 w-4 h-4 rounded border-border-base bg-background-canvas text-primary-container focus:ring-primary-container/40 focus:ring-offset-background-canvas"
                  />
                  <label className="text-body-sm font-body-sm text-on-surface-variant cursor-pointer" htmlFor="tos">
                    I agree to the <a className="text-primary hover:underline transition-all" href="#">Terms of Service</a> and <a className="text-primary hover:underline transition-all" href="#">Privacy Policy</a>
                  </label>
                </div>
                {errors.tos && (
                  <p className="text-[11px] text-danger flex items-center gap-1">
                    <AlertCircle className="h-3 w-3 shrink-0" />
                    {errors.tos.message}
                  </p>
                )}
              </div>

              {/* Submit button */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary-container text-background-canvas font-bold py-3 rounded-lg flex items-center justify-center gap-2 glow-cyan hover:brightness-110 hover:shadow-[0_0_25px_rgba(0,212,255,0.6)] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary-container"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </>
                )}
              </button>

            </form>

            <p className="text-center text-body-sm font-body-sm text-on-surface-variant">
              Already have an account?{" "}
              <Link className="text-primary-container hover:underline transition-all font-semibold" href="/login">
                Sign in
              </Link>
            </p>
          </motion.div>

          {/* Trust Badges */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-8 opacity-45 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-1.5 grayscale invert">
              <svg className="h-5 w-auto" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0L1.5 24h21L12 0z"></path></svg>
              <span className="font-bold text-[14px]">VERCEL</span>
            </div>
            <div className="flex items-center gap-1.5 grayscale invert">
              <svg className="h-4.5 w-auto" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H5v-2h10v2zm4-4H5v-2h14v2zm0-4H5V8h14v2z"></path></svg>
              <span className="font-bold text-[14px]">STRIPE</span>
            </div>
            <div className="flex items-center gap-1.5 grayscale invert">
              <svg className="h-5 w-auto" fill="currentColor" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L12 15.45 7.77 18l1.12-4.81-3.73-3.23 4.92-.42L12 5l2.02 4.54 4.92.42-3.73 3.23L16.23 18z"></path></svg>
              <span className="font-bold text-[14px]">LINEAR</span>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 px-6 sm:px-8 md:px-24 flex flex-col md:flex-row justify-between items-center gap-4 opacity-55 mt-auto">
        <div className="text-label-sm font-label-sm text-on-surface-variant">
          © 2026 Lumina. Built for the modern web.
        </div>
        <div className="flex items-center gap-6">
          <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Security</a>
          <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Status</a>
          <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Support</a>
        </div>
      </footer>

    </div>
  );
}
