import React from "react";
import Badge from "./Badge";
import { Bookmark, MapPin, Building2 } from "lucide-react";

interface JobCardProps {
  title: string;
  companyName: string;
  location: string;
  logoText?: string;
  logoBg?: string;
  sponsorshipScore: number;
  isNew?: boolean;
  tags?: string[];
  isBookmarked?: boolean;
  onBookmarkToggle?: () => void;
}

export default function JobCard({
  title,
  companyName,
  location,
  logoText = "CO",
  logoBg = "bg-indigo-50 text-indigo-600",
  sponsorshipScore,
  isNew = false,
  tags = [],
  isBookmarked = false,
  onBookmarkToggle,
}: JobCardProps) {
  return (
    <div className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md hover:shadow-slate-100/50 dark:hover:shadow-slate-950/50 flex flex-col md:flex-row justify-between gap-6 relative">
      {/* Save Button (Absolute positioned on mobile/desktop top-right) */}
      <button
        onClick={onBookmarkToggle}
        className="absolute top-6 right-6 p-1.5 rounded-full border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 cursor-pointer"
        aria-label="Bookmark job"
      >
        <Bookmark
          className={`w-4 h-4 ${isBookmarked ? "fill-brand-green text-brand-green" : ""}`}
        />
      </button>

      {/* Left: Logo & Job Details */}
      <div className="flex gap-4 items-start flex-1">
        {/* Company Logo Placeholder */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 shadow-sm border border-slate-100/60 dark:border-slate-800/60 ${logoBg}`}>
          {logoText}
        </div>

        {/* Job Metadata */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 flex-wrap pr-8">
            <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-green transition-colors duration-200">
              {title}
            </h4>
            {isNew && (
              <Badge variant="green" className="text-[10px] px-2 py-0">
                New
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-455 flex-wrap">
            <span className="flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" />
              {companyName}
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {location}
            </span>
          </div>

          {/* Tags List */}
          {tags.length > 0 && (
            <div className="flex items-center gap-2 mt-2.5 flex-wrap">
              {tags.map((tag, idx) => (
                <Badge key={idx} variant={idx === 0 ? "blue" : "gray"} className="text-[10px]">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Sponsorship Score */}
      <div className="flex flex-col justify-end items-start md:items-end w-full md:w-32 shrink-0 md:text-right border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-800">
        <div className="flex items-baseline gap-1 md:justify-end">
          <span className="text-2xl font-black text-brand-green leading-none">
            {sponsorshipScore}%
          </span>
        </div>
        <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mt-1 tracking-wide uppercase">
          Sponsorship Score
        </span>
        
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-2.5 overflow-hidden">
          <div
            className="h-full bg-brand-green rounded-full transition-all duration-500"
            style={{ width: `${sponsorshipScore}%` }}
          />
        </div>
      </div>
    </div>
  );
}
