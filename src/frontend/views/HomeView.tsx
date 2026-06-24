"use client";

import React, { useState, useMemo, useEffect } from "react";
import Header from "@/frontend/components/Header";
import Footer from "@/frontend/components/Footer";
import Button from "@/frontend/components/Button";
import Input from "@/frontend/components/Input";
import FeatureCard from "@/frontend/components/FeatureCard";
import JobCard from "@/frontend/components/JobCard";
import CompaniesView from "@/frontend/components/CompaniesView";
import ResourcesView from "@/frontend/components/ResourcesView";
import { Search, MapPin, UserCheck, Target, Handshake, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

// Mock job postings matching the visual elements and adding standard tech fields
interface MockJob {
  id: string;
  title: string;
  companyName: string;
  location: string;
  logoText: string;
  logoBg: string;
  sponsorshipScore: number;
  isNew?: boolean;
  tags?: string[];
}



export default function HomeView() {
  const [jobs, setJobs] = useState<MockJob[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [filteredKeyword, setFilteredKeyword] = useState("");
  const [filteredLocation, setFilteredLocation] = useState("");
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Record<string, boolean>>({
    "job-2": true, // Pre-bookmark one item to match Image 2
  });

  useEffect(() => {
    async function fetchJobs() {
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

        const rawJobs = json.data || [];
        
        const logoBackgrounds = [
          "bg-indigo-50 text-indigo-650 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-950/30",
          "bg-emerald-50 text-emerald-655 dark:text-emerald-400 border border-emerald-100/50 dark:border-emerald-950/30",
          "bg-purple-50 text-purple-650 dark:text-purple-400 border border-purple-100/50 dark:border-purple-950/30",
          "bg-rose-50 text-rose-650 dark:text-rose-400 border border-rose-100/50 dark:border-rose-950/30",
          "bg-blue-50 text-blue-650 dark:text-blue-400 border border-blue-100/50 dark:border-blue-950/30",
          "bg-amber-50 text-amber-655 dark:text-amber-400 border border-amber-100/50 dark:border-amber-950/30"
        ];

        const mapped: MockJob[] = rawJobs.map((job: any, index: number) => {
          const compName = job.company_name || "Unknown Company";
          const initials = compName
            .split(/\s+/)
            .map((w: string) => w[0])
            .filter(Boolean)
            .join("")
            .substring(0, 2)
            .toUpperCase() || "CO";

          const logoBg = logoBackgrounds[index % logoBackgrounds.length];

          // Determine tags
          const tags: string[] = [];
          if (job.sponsorship_status === "lmia_approved") {
            tags.push("LMIA Approved");
          } else if (job.sponsorship_status === "lmia_requested") {
            tags.push("LMIA Requested");
          } else {
            tags.push("Visa Sponsorship");
          }

          if (job.location) {
            tags.push("Relocation Available");
          }

          if (job.salary) {
            tags.push(job.salary);
          }

          // Check if job is new (created within past 3 days)
          let isNew = false;
          if (job.created_at) {
            const createdTime = new Date(job.created_at).getTime();
            const threeDaysAgo = Date.now() - 3 * 24 * 60 * 60 * 1000;
            isNew = createdTime > threeDaysAgo;
          }

          return {
            id: job.id,
            title: job.title || "Job Posting",
            companyName: compName,
            location: job.location ? `${job.location}, ${job.country || 'Canada'}` : (job.country || 'Canada'),
            logoText: initials,
            logoBg,
            sponsorshipScore: job.sponsorship_score || 85,
            isNew,
            tags
          };
        });

        setJobs(mapped);
      } catch (err: any) {
        console.error("Error loading jobs:", err);
        setError(err.message || "Failed to load jobs");
      } finally {
        setIsLoading(false);
      }
    }

    fetchJobs();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilteredKeyword(searchKeyword);
    setFilteredLocation(searchLocation);
    
    // Smooth scroll to the featured roles section on submit
    setTimeout(() => {
      const section = document.getElementById("featured-roles");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedJobs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Filter jobs based on submitted search queries
  const jobsToShow = useMemo(() => {
    return jobs.filter((job) => {
      const matchesKeyword =
        !filteredKeyword ||
        job.title.toLowerCase().includes(filteredKeyword.toLowerCase()) ||
        job.companyName.toLowerCase().includes(filteredKeyword.toLowerCase()) ||
        job.tags?.some((t) => t.toLowerCase().includes(filteredKeyword.toLowerCase()));
      
      const matchesLocation =
        !filteredLocation ||
        job.location.toLowerCase().includes(filteredLocation.toLowerCase());
      
      return matchesKeyword && matchesLocation;
    });
  }, [jobs, filteredKeyword, filteredLocation]);

  const [activeTab, setActiveTab] = useState<"search" | "companies" | "resources" | "dashboard">("search");

  // Sync state with URL hash updates to handle navigation from external pages (like /dashboard)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#companies") {
        setActiveTab("companies");
      } else if (hash === "#resources") {
        setActiveTab("resources");
      } else if (hash === "#search" || hash === "") {
        setActiveTab("search");
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-brand-green selection:text-white flex flex-col transition-colors duration-200">
      {/* 1. Header Component */}
      <Header activeTab={activeTab} onTabChange={setActiveTab} hasNotification={true} />

      {activeTab === "search" ? (
        <>
          {/* 2. Hero Section with Search Banner */}
          <section className="bg-brand-light-bg dark:bg-brand-dark/20 py-16 md:py-24 border-b border-slate-100 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-200">
        {/* Subtle background glow decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-semibold mb-6 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            Verified Sponsorship Database
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-slate-850 dark:text-white tracking-tight leading-tight max-w-3xl mx-auto mb-6">
            Find jobs with guaranteed visa sponsorship
          </h1>

          <p className="text-base text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
            The premium hub aggregating verified visa sponsorship jobs worldwide. Verified data, transparent processes, and direct matching.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 shadow-xl shadow-slate-200/40 dark:shadow-slate-950/40 flex flex-col md:flex-row gap-3 max-w-3xl mx-auto transition-colors duration-200"
          >
            <div className="flex-1">
              <Input
                icon={<Search className="w-4 h-4 text-slate-400" />}
                placeholder="Job Title, Keyword"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                containerClassName="h-full"
                className="border-0 bg-slate-50/50 hover:bg-slate-50 py-3"
              />
            </div>
            
            <div className="hidden md:block w-px bg-slate-100 dark:bg-slate-800 self-stretch my-2" />

            <div className="flex-1">
              <Input
                icon={<MapPin className="w-4 h-4 text-slate-400" />}
                placeholder="Country or Region"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                containerClassName="h-full"
                className="border-0 bg-slate-50/50 hover:bg-slate-50 py-3"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="px-8 py-3 md:py-auto font-bold tracking-wide w-full md:w-auto"
            >
              Search
            </Button>
          </form>
        </div>
      </section>

      {/* 3. The VisaBridge Path Section */}
      <section className="py-20 bg-white dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800/80 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-black text-slate-850 dark:text-white tracking-tight mb-4">
              The VisaBridge Path
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              We cut through the immigration noise to match you with employers who have the legal authority and budget to sponsor your visa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<UserCheck className="w-5 h-5 text-brand-green" />}
              title="Profile Verification"
              description="Complete your professional profile and state your visa needs. Our AI verifies your eligibility for different global visa tiers."
            />
            <FeatureCard
              icon={<Target className="w-5 h-5 text-brand-green" />}
              title="Sponsorship Matching"
              description="Browse jobs with real-time 'Sponsorship Scores' based on the company's historical filing data and current license status."
            />
            <FeatureCard
              icon={<Handshake className="w-5 h-5 text-brand-green" />}
              title="Direct Support"
              description="Apply with confidence. Our partner immigration lawyers provide a free preliminary review for every successful interview."
            />
          </div>
        </div>
      </section>

      {/* 4. Featured Roles Section */}
      <section id="featured-roles" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <h2 className="text-2xl font-black text-slate-850 dark:text-white tracking-tight mb-2">
                Featured Roles
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                Latest aggregated opportunities with verified H1-B, Skilled Worker, and Global Talent visa support.
              </p>
            </div>
            
            <button
              onClick={() => {
                setSearchKeyword("");
                setSearchLocation("");
                setFilteredKeyword("");
                setFilteredLocation("");
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green hover:text-brand-green-hover transition-colors group cursor-pointer bg-transparent border-0 p-0"
            >
              View all {!isLoading ? jobs.length : "..."} jobs
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Cards Container */}
          <div className="flex flex-col gap-4">
            {isLoading ? (
              <div className="flex flex-col gap-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between gap-6 relative animate-pulse">
                    <div className="flex gap-4 items-start flex-1">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-850 shrink-0 border border-slate-150 dark:border-slate-800" />
                      <div className="flex-1 space-y-2 py-1">
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-full w-2/3" />
                        <div className="flex gap-2">
                          <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full w-1/4" />
                          <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full w-1/3" />
                        </div>
                        <div className="flex gap-2 mt-2">
                          <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded-lg w-20" />
                          <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded-lg w-24" />
                        </div>
                      </div>
                    </div>
                    <div className="w-full md:w-32 flex flex-col justify-end gap-2 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-800">
                      <div className="h-6 bg-slate-100 dark:bg-slate-800 rounded-full w-12 self-start md:self-end" />
                      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full w-20 self-start md:self-end" />
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-1" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="bg-white dark:bg-slate-900 border border-red-100 dark:border-red-950/20 rounded-2xl p-8 text-center transition-colors">
                <p className="text-sm text-red-500 dark:text-red-400 font-bold mb-1">Could not connect to live database</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">Please make sure the API server is running ({error})</p>
                <button
                  onClick={() => window.location.reload()}
                  className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350 font-bold px-4 py-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-750 transition-colors cursor-pointer"
                >
                  Retry Connection
                </button>
              </div>
            ) : jobsToShow.length > 0 ? (
              <div className="flex flex-col gap-8 animate-fade-in">
                <div className="flex flex-col gap-4">
                  {jobsToShow.slice(0, 4).map((job) => (
                    <JobCard
                      key={job.id}
                      title={job.title}
                      companyName={job.companyName}
                      location={job.location}
                      logoText={job.logoText}
                      logoBg={job.logoBg}
                      sponsorshipScore={job.sponsorshipScore}
                      isNew={job.isNew}
                      tags={job.tags}
                      isBookmarked={!!bookmarkedJobs[job.id]}
                      onBookmarkToggle={() => toggleBookmark(job.id)}
                    />
                  ))}
                </div>

                {jobsToShow.length > 4 && (
                  <div className="flex flex-col items-center gap-4 mt-2 p-8 text-center bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg transition-colors relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full blur-[80px] pointer-events-none" />
                    <div>
                      <h4 className="text-lg font-extrabold text-slate-850 dark:text-white mb-2">
                        Unlock {jobsToShow.length - 4} More Active Roles
                      </h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium max-w-xl mx-auto">
                        Create a free account or sign in to browse all verified visa-sponsoring opportunities, apply directly, and track your applications.
                      </p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto z-10">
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
            ) : (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-12 text-center transition-colors duration-200">
                <p className="text-slate-400 dark:text-slate-500 font-medium mb-2">No matching jobs found</p>
                <button
                  onClick={() => {
                    setSearchKeyword("");
                    setSearchLocation("");
                    setFilteredKeyword("");
                    setFilteredLocation("");
                  }}
                  className="text-xs text-brand-green font-bold hover:underline cursor-pointer"
                >
                  Clear search filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
        </>
      ) : activeTab === "companies" ? (
        <section className="py-16 bg-slate-50 dark:bg-slate-950 flex-1 transition-colors duration-200 animate-fade-in">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <CompaniesView />
          </div>
        </section>
      ) : (
        <section className="py-16 bg-slate-50 dark:bg-slate-950 flex-1 transition-colors duration-200 animate-fade-in">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <ResourcesView />
          </div>
        </section>
      )}

      {/* 5. CTA Banner Section */}
      <section className="py-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-dark dark:bg-slate-900 rounded-3xl p-8 md:p-12 border border-brand-dark-hover dark:border-slate-800 shadow-xl flex flex-col lg:flex-row justify-between items-center gap-8 relative overflow-hidden transition-colors duration-200">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="flex-1 max-w-xl text-center lg:text-left relative z-10">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white dark:text-slate-150 tracking-tight mb-4">
                Ready to bridge the gap?
              </h3>
              <p className="text-sm text-slate-400 dark:text-slate-400 leading-relaxed font-medium">
                Join 50,000+ international professionals who found their dream roles abroad. Your next chapter starts with a single click.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto relative z-10">
              <Link href="/auth?signup=true" className="w-full sm:w-auto">
                <Button variant="primary" className="font-bold tracking-wide w-full px-8">
                  Sign up for free
                </Button>
              </Link>
              <Link href="/auth" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="font-bold tracking-wide text-white border-white/20 hover:bg-white/10 w-full px-8"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Footer Component */}
      <Footer />
    </div>
  );
}
