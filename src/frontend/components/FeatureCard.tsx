import React from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
  className = "",
}: FeatureCardProps) {
  return (
    <div className={`flex flex-col items-center text-center p-6 transition-all duration-300 ${className}`}>
      {/* Icon Container */}
      <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 text-brand-green mb-5 shadow-sm shadow-emerald-100/30 dark:shadow-emerald-950/20 transition-colors duration-200">
        <div className="w-6 h-6 flex items-center justify-center">
          {icon}
        </div>
      </div>
      
      {/* Title */}
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3 tracking-tight">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
        {description}
      </p>
    </div>
  );
}
