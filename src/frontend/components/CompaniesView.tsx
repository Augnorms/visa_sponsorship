"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Input from "./Input";
import Button from "./Button";
import { Search, Building2, MapPin, Award, ArrowUpRight, Briefcase } from "lucide-react";

interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  logoText: string;
  logoBg: string;
  sponsorshipScore: number;
  visaTiers: string[];
  activeRolesCount: number;
  popularRoles: string[];
}

export default function CompaniesView() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const industries = ["All", "Technology", "Finance", "Healthcare", "Engineering"];

  useEffect(() => {
    async function fetchCompanies() {
      try {
        setIsLoading(true);
        setError(null);
        
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
        const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
        
        const res = await fetch(`${cleanBaseUrl}api/jobs`);
        if (!res.ok) {
          throw new Error(`Failed to fetch jobs (Status: ${res.status})`);
        }
        
        const json = await res.json();
        if (!json.success) {
          throw new Error(json.message || "Failed to load jobs data");
        }

        const jobs = json.data || [];
        
        if (jobs.length === 0) {
          setCompanies([]);
          return;
        }

        const companyMap: Record<string, {
          name: string;
          location: string;
          sponsorshipScore: number;
          visaTiers: Set<string>;
          popularRoles: string[];
          activeRolesCount: number;
        }> = {};

        jobs.forEach((job: any) => {
          const cName = job.company_name || "Unknown Company";
          if (!companyMap[cName]) {
            companyMap[cName] = {
              name: cName,
              location: job.location || "Canada",
              sponsorshipScore: job.sponsorship_score || 85,
              visaTiers: new Set<string>(),
              popularRoles: [],
              activeRolesCount: 0,
            };
          }

          const company = companyMap[cName];
          company.activeRolesCount += 1;
          
          if (company.popularRoles.length < 3 && !company.popularRoles.includes(job.title)) {
            company.popularRoles.push(job.title);
          }
          
          if (job.sponsorship_status === "lmia_approved") {
            company.visaTiers.add("LMIA Approved");
          } else if (job.sponsorship_status === "lmia_requested") {
            company.visaTiers.add("LMIA Requested");
          } else {
            company.visaTiers.add("Visa Sponsorship");
          }

          if (job.sponsorship_score && job.sponsorship_score > company.sponsorshipScore) {
            company.sponsorshipScore = job.sponsorship_score;
          }
        });

        const mappedCompanies: Company[] = Object.entries(companyMap).map(([name, data], index) => {
          // Compute initials
          const initials = name
            .split(/\s+/)
            .map((w) => w[0])
            .filter(Boolean)
            .join("")
            .substring(0, 2)
            .toUpperCase() || "CO";

          // Determine industry
          const getIndustry = (roles: string[], compName: string): string => {
            const text = [...roles, compName].join(" ").toLowerCase();
            if (text.match(/software|developer|coder|frontend|backend|fullstack|data scientist|ai|cloud|systems analyst|network|architecture|solution/)) {
              return "Technology";
            }
            if (text.match(/finance|bank|investment|capital|accountant|analyst|audit|securities/)) {
              return "Finance";
            }
            if (text.match(/health|nurse|medical|doctor|clinical|hospital|bio|pharm|dent/)) {
              return "Healthcare";
            }
            if (text.match(/engineer|construction|mechanic|operator|robotics|machin|electrician|plumber|drill/)) {
              return "Engineering";
            }
            return "Engineering"; // Fallback to "Engineering"
          };

          const industry = getIndustry(data.popularRoles, name);

          // Select matching premium color scheme for company logo box
          let logoBg = "bg-slate-50 dark:bg-slate-950/40 text-slate-650 dark:text-slate-400";
          if (industry === "Technology") {
            logoBg = "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400";
          } else if (industry === "Finance") {
            logoBg = "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-650 dark:text-emerald-400";
          } else if (industry === "Healthcare") {
            logoBg = "bg-blue-50 dark:bg-blue-950/40 text-blue-650 dark:text-blue-400";
          } else if (industry === "Engineering") {
            logoBg = "bg-amber-50 dark:bg-amber-950/40 text-amber-655 dark:text-amber-400";
          }

          return {
            id: `co-${index}`,
            name,
            industry,
            location: data.location,
            logoText: initials,
            logoBg,
            sponsorshipScore: data.sponsorshipScore,
            visaTiers: Array.from(data.visaTiers),
            activeRolesCount: data.activeRolesCount,
            popularRoles: data.popularRoles,
          };
        });

        setCompanies(mappedCompanies);
      } catch (err: any) {
        console.error("Error fetching companies:", err);
        setError(err.message || "An unexpected error occurred while loading sponsors.");
        setCompanies([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchCompanies();
  }, []);

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesSearch =
        company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.visaTiers.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesIndustry = selectedIndustry === "All" || company.industry === selectedIndustry;

      return matchesSearch && matchesIndustry;
    });
  }, [companies, searchQuery, selectedIndustry]);

  return (
    <div className="w-full">
      {/* Search and Filters Header */}
      <div className="mb-10 flex flex-col gap-6">
        <div className="max-w-2xl">
          <h3 className="text-xl font-bold text-slate-850 dark:text-white tracking-tight mb-2">
            Explore Verified Sponsors
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Search and filter global employers with active sponsorship licenses, verified by visa success history.
          </p>
        </div>

        {/* Inputs & Filter Tags */}
        <div className="flex flex-col gap-4">
          <div className="max-w-lg">
            <Input
              icon={<Search className="w-4 h-4 text-slate-400" />}
              placeholder="Search by company name, location, or visa type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-brand-green py-2.5"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-1.5">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setSelectedIndustry(ind)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  selectedIndustry === ind
                    ? "bg-brand-green text-white shadow-md shadow-brand-green/10"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid List */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden animate-pulse"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex gap-4 items-start w-full">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-100 dark:border-slate-800" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-4 bg-slate-250 dark:bg-slate-700 rounded-full w-3/4" />
                    <div className="flex gap-2">
                      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full w-1/3" />
                      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full w-1/4" />
                    </div>
                  </div>
                </div>
                <div className="w-16 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg" />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded-lg w-20" />
                <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded-lg w-24" />
              </div>

              <div className="border-t border-slate-100 dark:border-slate-850 pt-4 flex flex-col gap-3">
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-2/3" />
                <div className="bg-slate-50/50 dark:bg-slate-950/30 p-3 rounded-xl border border-slate-100 dark:border-slate-850 space-y-2">
                  <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full w-1/4" />
                  <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full w-5/6" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-white dark:bg-slate-900 border border-red-100 dark:border-red-950/20 rounded-3xl p-8 text-center transition-colors mb-6">
          <p className="text-sm text-red-500 dark:text-red-400 font-bold mb-1">Could not connect to live server</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">Please make sure the API server is running ({error})</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => window.location.reload()}
              className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350 font-bold px-4 py-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-750 transition-colors"
            >
              Retry Live Sync
            </button>
          </div>
        </div>
      ) : null}

      {!isLoading && filteredCompanies.length > 0 ? (
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            {filteredCompanies.slice(0, 6).map((company) => (
              <div
                key={company.id}
                className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-750 hover:shadow-md hover:shadow-slate-100/50 dark:hover:shadow-slate-950/50 flex flex-col justify-between gap-5 relative overflow-hidden"
              >
                {/* Card top details */}
                <div className="flex justify-between items-start gap-4">
                  <div className="flex gap-4 items-start">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 border border-slate-100 dark:border-slate-800 shadow-sm ${company.logoBg}`}>
                      {company.logoText}
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-100 group-hover:text-brand-green transition-colors duration-150">
                        {company.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          {company.industry}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {company.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-right flex flex-col items-end">
                    <div className="flex items-center gap-1 text-brand-green font-black text-lg">
                      <Award className="w-4 h-4 shrink-0 text-brand-green" />
                      {company.sponsorshipScore}%
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Sponsor Rating
                    </span>
                  </div>
                </div>

                {/* Supported Visas */}
                <div className="flex flex-wrap gap-1.5">
                  {company.visaTiers.map((visa, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold py-1 px-2.5 bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/80 rounded-lg"
                    >
                      {visa}
                    </span>
                  ))}
                </div>

                {/* Active Roles & Popular Listings */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-350">
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                      {company.activeRolesCount} active sponsorship listings
                    </span>
                    <a
                      href="#"
                      className="text-brand-green hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      Explore roles
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="flex flex-col gap-1.5 bg-slate-50/50 dark:bg-slate-950/30 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Sponsoring Roles Like
                    </span>
                    <div className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      {company.popularRoles.map((role, idx) => (
                        <span key={idx} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-brand-green/60 rounded-full" />
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCompanies.length > 6 && (
            <div className="flex flex-col items-center gap-4 mt-2 p-8 text-center bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-colors relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full blur-[80px] pointer-events-none" />
              <div>
                <h4 className="text-lg font-extrabold text-slate-850 dark:text-white mb-2">
                  Unlock {filteredCompanies.length - 6} More Verified Sponsors
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium max-w-xl mx-auto">
                  Sign up or log in to view the complete list of verified sponsors, detailed contact options, and active visa openings.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto">
                <Link href="/auth?signup=true" className="w-full sm:w-auto">
                  <Button variant="primary" className="flex items-center justify-center gap-2 px-8 py-3.5 font-bold tracking-wide w-full sm:w-auto">
                    Create Free Account
                    <ArrowUpRight className="w-4 h-4 animate-bounce" />
                  </Button>
                </Link>
                <Link href="/auth" className="w-full sm:w-auto">
                  <Button variant="outline" className="flex items-center justify-center gap-2 px-8 py-3.5 font-bold tracking-wide w-full sm:w-auto border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      ) : !isLoading ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-12 text-center transition-colors">
          <p className="text-slate-400 dark:text-slate-500 font-medium mb-2">No matching companies found</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedIndustry("All");
            }}
            className="text-xs text-brand-green font-bold hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : null}
    </div>
  );
}

