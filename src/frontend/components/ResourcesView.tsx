"use client";

import React, { useState } from "react";
import { Compass, CheckSquare, FileDown, BookOpen, ExternalLink, HelpCircle, GraduationCap, Map } from "lucide-react";

interface VisaRoute {
  id: string;
  country: string;
  name: string;
  requirements: string[];
  processingTime: string;
  icon: React.ReactNode;
}

const VISA_ROUTES: VisaRoute[] = [
  {
    id: "route-1",
    country: "Canada",
    name: "LMIA Work Visa & GTS",
    requirements: [
      "Job offer from a verified LMIA approved employer",
      "NOC TEER category matching target occupation skills",
      "Fast-track 2-week processing for GTS tech roles",
      "Medical exam & police clearance certificates",
    ],
    processingTime: "2 weeks (GTS) or 1 to 2 months",
    icon: <Map className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
  },
  {
    id: "route-2",
    country: "Luxembourg",
    name: "Highly Skilled Worker / Blue Card",
    requirements: [
      "Employment contract for >=1 year with local sponsor",
      "Salary of at least 1.5 times the average annual salary",
      "Higher education degree matching professional sector",
      "Registration with the Ministry of Foreign Affairs",
    ],
    processingTime: "4 to 8 weeks",
    icon: <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
  },
  {
    id: "route-3",
    country: "Australia",
    name: "TSS Visa (Subclass 482)",
    requirements: [
      "Nomination by an approved business sponsor",
      "Minimum of 2 years relevant full-time work experience",
      "Approved skills assessment (for specific roles)",
      "Minimum English proficiency (IELTS or equivalent)",
    ],
    processingTime: "2 to 5 weeks",
    icon: <Compass className="w-5 h-5 text-emerald-650 dark:text-emerald-400" />,
  },
  {
    id: "route-4",
    country: "New Zealand",
    name: "Accredited Employer Work Visa (AEWV)",
    requirements: [
      "Job offer from a registered accredited NZ employer",
      "Job Check validation confirming local candidate test",
      "ANZSCO skill level compliance matching salary rules",
      "Median wage threshold requirements met",
    ],
    processingTime: "3 to 6 weeks",
    icon: <BookOpen className="w-5 h-5 text-teal-650 dark:text-teal-400" />,
  },
  {
    id: "route-5",
    country: "United Kingdom",
    name: "Skilled Worker Visa",
    requirements: [
      "Job offer from a licensed Home Office sponsor",
      "Valid Certificate of Sponsorship (CoS)",
      "Minimum salary threshold matching standard rates",
      "B1 level English language competency",
    ],
    processingTime: "3 to 8 weeks",
    icon: <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
  },
  {
    id: "route-6",
    country: "Germany",
    name: "EU Blue Card",
    requirements: [
      "Recognized university degree matching job description",
      "Binding job contract with German employer",
      "Salary threshold (€45,300 / €41,041 for tech shortages)",
      "Fast-track processing available for professionals",
    ],
    processingTime: "2 to 6 weeks",
    icon: <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  },
];

interface ToolKitItem {
  title: string;
  description: string;
  format: string;
}

const TOOLKITS: ToolKitItem[] = [
  {
    title: "International CV Template",
    description: "ATS-friendly resume structure optimized for relocations, emphasizing sponsorship requirements.",
    format: "PDF & DOCX",
  },
  {
    title: "Sponsorship Cover Letter Template",
    description: "Sponsorship pitch scripts that highlight global qualification tiers for recruiters.",
    format: "Google Docs",
  },
  {
    title: "Cost of Living & Relocation Calculator",
    description: "Spreadsheet tool to estimate moving expenses, flight costs, visa fees, and salary conversions.",
    format: "Excel Sheet",
  },
];

export default function ResourcesView() {
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    "check-1": true,
    "check-2": false,
    "check-3": false,
    "check-4": false,
    "check-5": false,
  });

  const toggleCheck = (id: string) => {
    setChecklist((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const checklistItems = [
    { id: "check-1", label: "Verify passport validity (must exceed 6 months from target relocation date)" },
    { id: "check-2", label: "Obtain credentials assessment (ECA for Canada, NZQA for New Zealand, or equivalent)" },
    { id: "check-3", label: "Prepare official English/French language certifications (IELTS, CELPIP, or PTE)" },
    { id: "check-4", label: "Adapt resume formats to target standards (such as Canadian ATS templates)" },
    { id: "check-5", label: "Verify target employer's accredited visa status before submitting application" },
  ];


  return (
    <div className="w-full flex flex-col gap-12">
      {/* Introduction */}
      <div>
        <h3 className="text-xl font-bold text-slate-850 dark:text-white tracking-tight mb-2">
          Visa & Relocation Resources
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
          Comprehensive step-by-step guides, interactive toolkits, and visa requirements to help you land your next role abroad.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Visa Pathways list */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-2">
            <Compass className="w-4 h-4" /> Global Visa Pathways
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VISA_ROUTES.map((route) => (
              <div
                key={route.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl flex flex-col justify-between gap-4 transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl">
                      {route.icon}
                    </div>
                    <span className="text-[10px] font-bold py-1 px-2 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 text-slate-500 dark:text-slate-400 rounded-md">
                      {route.country}
                    </span>
                  </div>

                  <div>
                    <h5 className="text-sm font-extrabold text-slate-850 dark:text-white">
                      {route.name}
                    </h5>
                    <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                      Average processing: {route.processingTime}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-850 pt-2 flex flex-col gap-1.5">
                    <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wide">
                      Core Requirements
                    </span>
                    <ul className="text-[11px] text-slate-650 dark:text-slate-400 font-medium flex flex-col gap-1 list-none pl-0">
                      {route.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-1">
                          <span className="w-1 h-1 bg-brand-green rounded-full shrink-0 mt-1.5" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Relocation Toolkit & Checklists */}
        <div className="flex flex-col gap-8">
          
          {/* Checklist */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 rounded-3xl flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 flex items-center gap-2">
              <CheckSquare className="w-4.5 h-4.5" /> Relocation Checklist
            </h4>

            <div className="flex flex-col gap-3.5 mt-2">
              {checklistItems.map((item) => (
                <label
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className="flex items-start gap-3 cursor-pointer group text-xs select-none"
                >
                  <input
                    type="checkbox"
                    checked={!!checklist[item.id]}
                    onChange={() => {}} // handled by parent onClick
                    className="w-4 h-4 accent-brand-green border-slate-300 dark:border-slate-700 rounded cursor-pointer mt-0.5"
                  />
                  <span className={`font-medium transition-all duration-150 ${
                    checklist[item.id]
                      ? "text-slate-400 dark:text-slate-500 line-through decoration-slate-300 dark:decoration-slate-700"
                      : "text-slate-650 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white"
                  }`}>
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Downloadable Toolkits */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 rounded-3xl flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 flex items-center gap-2">
              <FileDown className="w-4.5 h-4.5" /> Relocation Toolkit
            </h4>

            <div className="flex flex-col gap-3.5 mt-2">
              {TOOLKITS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center gap-3 p-3 bg-slate-50/50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 rounded-xl hover:border-slate-200 dark:hover:border-slate-800 transition-colors"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {item.title}
                    </span>
                    <span className="text-[10px] text-slate-450 dark:text-slate-500 font-normal line-clamp-1 leading-normal">
                      {item.description}
                    </span>
                  </div>
                  <button className="flex items-center justify-center p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-brand-green cursor-pointer shrink-0 transition-colors">
                    <FileDown className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
