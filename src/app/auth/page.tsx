"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Button from "@/frontend/components/Button";
import Input from "@/frontend/components/Input";
import { Globe, ArrowLeft, Mail, Lock, User, CheckCircle2, ShieldAlert } from "lucide-react";

function AuthFormContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Read signup query param if set
  const isSignUpDefault = searchParams.get("signup") === "true";
  
  const [isSignUp, setIsSignUp] = useState(isSignUpDefault);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Sync state if query parameters change
  useEffect(() => {
    setIsSignUp(searchParams.get("signup") === "true");
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (isSignUp && !name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      return;
    }
    if (isSignUp && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    // Simulate API Auth Request
    setTimeout(() => {
      setIsLoading(false);
      if (isSignUp) {
        setSuccess("Account created successfully! Redirecting...");
        setTimeout(() => {
          router.push("/");
        }, 1500);
      } else {
        setSuccess("Signed in successfully! Redirecting...");
        setTimeout(() => {
          router.push("/");
        }, 1500);
      }
    }, 1200);
  };

  const handleOAuthLogin = (provider: "google" | "github") => {
    setError("");
    setSuccess("");
    setIsLoading(true);
    
    // Simulate OAuth transition
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(`Successfully authenticated via ${provider === "google" ? "Google" : "GitHub"}! Redirecting...`);
      setTimeout(() => {
        router.push("/");
      }, 1500);
    }, 1000);
  };

  return (
    <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl rounded-3xl p-8 relative overflow-hidden backdrop-blur-xl transition-colors duration-200">
      {/* Absolute top glow highlight */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-green via-emerald-500 to-teal-600" />

      {/* Header Logo */}
      <div className="text-center mb-8 flex flex-col items-center">
        <Link href="/" className="flex items-center gap-2 cursor-pointer mb-2">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-green/10 text-brand-green shadow-sm">
            <Globe className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <span className="text-xl font-black text-slate-850 dark:text-white tracking-tight">
            Visa<span className="text-brand-green">Bridge</span>
          </span>
        </Link>
        <p className="text-xs text-slate-450 dark:text-slate-400 font-medium tracking-wide">
          {isSignUp ? "Join our verified global talent database" : "Welcome back to your global dashboard"}
        </p>
      </div>

      {/* Sign In / Sign Up Slide Toggle */}
      <div className="grid grid-cols-2 bg-slate-100/80 dark:bg-slate-800/85 p-1.5 rounded-xl mb-6 relative transition-colors duration-200">
        <button
          type="button"
          onClick={() => {
            setError("");
            setIsSignUp(false);
            // update URL silently
            window.history.replaceState(null, "", "/auth");
          }}
          className={`py-2 text-xs font-bold rounded-lg cursor-pointer transition-all duration-300 relative z-10 ${
            !isSignUp ? "text-slate-800 dark:text-white bg-white dark:bg-slate-700 shadow-sm" : "text-slate-450 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setError("");
            setIsSignUp(true);
            // update URL silently
            window.history.replaceState(null, "", "/auth?signup=true");
          }}
          className={`py-2 text-xs font-bold rounded-lg cursor-pointer transition-all duration-300 relative z-10 ${
            isSignUp ? "text-slate-800 dark:text-white bg-white dark:bg-slate-700 shadow-sm" : "text-slate-450 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
          }`}
        >
          Create Account
        </button>
      </div>

      {/* Feedback Messages */}
      {error && (
        <div className="mb-4 p-3.5 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-rose-600 dark:text-rose-455 rounded-xl text-xs font-semibold flex items-center gap-2 animate-shake">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}
      {success && (
        <div className="mb-4 p-3.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-455 rounded-xl text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {success}
        </div>
      )}

      {/* Auth Submit Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {isSignUp && (
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            icon={<User className="w-4 h-4 text-slate-400" />}
            required
          />
        )}

        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<Mail className="w-4 h-4 text-slate-400" />}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock className="w-4 h-4 text-slate-400" />}
          required
        />

        {isSignUp && (
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            icon={<Lock className="w-4 h-4 text-slate-400" />}
            required
          />
        )}

        {!isSignUp && (
          <div className="flex justify-end -mt-1">
            <a href="#" className="text-xs text-brand-green hover:text-brand-green-hover font-bold transition-all">
              Forgot password?
            </a>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full py-3.5 mt-2 font-bold tracking-wide shadow-lg shadow-brand-green/20"
          isLoading={isLoading}
        >
          {isSignUp ? "Register" : "Sign In"}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative my-6 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-100 dark:border-slate-800" />
        </div>
        <span className="relative bg-white dark:bg-slate-900 px-4 text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">
          Or Continue With
        </span>
      </div>

      {/* OAuth 2.0 Social Buttons */}
      <div className="grid grid-cols-2 gap-3.5">
        {/* Google OAuth */}
        <button
          type="button"
          onClick={() => handleOAuthLogin("google")}
          className="flex items-center justify-center gap-2 border border-slate-200/80 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 py-2.5 px-4 rounded-xl cursor-pointer transition-all duration-200 text-xs font-bold text-slate-650 dark:text-slate-300"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" width="16" height="16">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          Google
        </button>

        {/* GitHub OAuth */}
        <button
          type="button"
          onClick={() => handleOAuthLogin("github")}
          className="flex items-center justify-center gap-2 border border-slate-200/80 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 py-2.5 px-4 rounded-xl cursor-pointer transition-all duration-200 text-xs font-bold text-slate-650 dark:text-slate-300"
        >
          <svg className="w-4 h-4 fill-slate-700 dark:fill-slate-300" viewBox="0 0 24 24" width="16" height="16">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          GitHub
        </button>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden selection:bg-brand-green selection:text-white transition-colors duration-200">
      {/* Decorative premium background elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-green/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Back Button */}
      <div className="absolute top-6 left-6 z-25">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-450 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors py-2 px-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>
      </div>

      <Suspense fallback={
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl rounded-3xl p-8 flex flex-col items-center justify-center min-h-[400px] transition-colors duration-200">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-brand-green" />
        </div>
      }>
        <AuthFormContent />
      </Suspense>
    </main>
  );
}
