"use client";

import React, { useState } from "react";
import Header from "@/frontend/components/Header";
import Footer from "@/frontend/components/Footer";
import OverviewView from "@/frontend/components/OverviewView";
import { Sparkles, Inbox, ShieldCheck, Compass, ArrowRight } from "lucide-react";

export default function DashboardView() {
  const [subTab, setSubTab] = useState<"overview" | "applications" | "documents" | "visa">("overview");
  const [isEmpty, setIsEmpty] = useState(false);
  const [userAvatarUrl, setUserAvatarUrl] = useState<string | undefined>(
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
  );

  const subTabs = [
    { id: "overview" as const, label: "Overview" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-brand-green selection:text-white flex flex-col transition-colors duration-200">
      {/* Logged in Header component */}
      <Header activeTab="dashboard" isLoggedIn={true} hasNotification={true} userAvatarUrl={userAvatarUrl} onAvatarChange={setUserAvatarUrl} />

      {/* Main Dashboard Area */}
      <main className="flex-1 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          
          {/* Welcome Banner */}
          <div className="bg-brand-dark dark:bg-slate-900 border border-brand-dark-hover dark:border-slate-800 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl shadow-slate-200/5 dark:shadow-none transition-colors duration-200">
            {/* Glow decoration */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-green/20 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-green/20 text-brand-green-light dark:text-brand-green text-[10px] font-bold uppercase tracking-wider self-start">
                <Sparkles className="w-3.5 h-3.5" />
                Immigration Hub
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                Your Relocation Journey
              </h2>
              <p className="text-sm text-slate-400 dark:text-slate-455 leading-relaxed font-medium">
                Keep track of your documents, review saved jobs, and check your pre-qualification eligibility status all in one place.
              </p>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 pb-px gap-6 overflow-x-auto select-none">
            {subTabs.map((tab) => {
              const isSubActive = subTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSubTab(tab.id)}
                  className={`relative pb-3 text-sm font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                    isSubActive
                      ? "text-brand-green"
                      : "text-slate-400 hover:text-slate-655 dark:hover:text-slate-300"
                  }`}
                >
                  {tab.label}
                  {isSubActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-green rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Dynamic Tab Views */}
          {subTab === "overview" && (
            <OverviewView
              isEmpty={isEmpty}
              setIsEmpty={setIsEmpty}
              userAvatarUrl={userAvatarUrl}
              onAvatarChange={setUserAvatarUrl}
            />
          )}

        </div>
      </main>

      {/* Footer component */}
      <Footer />
    </div>
  );
}
