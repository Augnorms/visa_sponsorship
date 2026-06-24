"use client";

import React from "react";
import { LayoutDashboard, CheckCircle2, ArrowRight } from "lucide-react";

interface OverviewViewProps {
  isEmpty: boolean;
  setIsEmpty: (isEmpty: boolean) => void;
  userAvatarUrl?: string;
  onAvatarChange?: (url: string | undefined) => void;
}

export default function OverviewView({
  isEmpty,
  setIsEmpty,
  userAvatarUrl,
  onAvatarChange,
}: OverviewViewProps) {
  if (isEmpty) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[350px] shadow-sm animate-fade-in transition-colors duration-200">
        <div className="p-4 bg-brand-green/10 text-brand-green rounded-2xl mb-4">
          <LayoutDashboard className="w-8 h-8" />
        </div>
        <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-100 mb-1">
          Relocation Overview is Uninitialized
        </h4>
        <p className="text-xs text-slate-550 dark:text-slate-400 max-w-sm leading-relaxed mb-6 font-medium">
          Set up your target countries, upload credentials checklist, or bookmark visa-sponsorship roles to populate your tracking hub.
        </p>
        <button
          onClick={() => setIsEmpty(false)}
          className="px-5 py-2.5 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-bold rounded-xl shadow-md shadow-brand-green/10 flex items-center gap-1.5 cursor-pointer transition-all"
        >
          Initialize Dashboard Profile
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[350px] shadow-sm animate-fade-in transition-colors duration-200">
      <div className="p-4 bg-brand-green/10 text-brand-green rounded-2xl mb-4">
        <CheckCircle2 className="w-8 h-8" />
      </div>
      <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-100 mb-1">
        Relocation Profile Initialized
      </h4>
      <p className="text-xs text-slate-550 dark:text-slate-400 max-w-sm leading-relaxed mb-6 font-medium">
        Welcome back, Alex! Your relocation overview tracker is active. You have 3 active application tracks and your readiness is at 75%.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => setIsEmpty(true)}
          className="px-5 py-2.5 bg-slate-150 hover:bg-slate-200 dark:bg-slate-805 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer transition-all border border-slate-200 dark:border-slate-800"
        >
          Reset Profile
        </button>
        <button 
          onClick={() => alert("Redirecting to profile preferences...")}
          className="px-5 py-2.5 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-bold rounded-xl shadow-md shadow-brand-green/10 flex items-center gap-1.5 cursor-pointer transition-all"
        >
          Manage Preferences
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
