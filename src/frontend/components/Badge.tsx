import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "green" | "blue" | "gray" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "gray",
  className = "",
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-150";

  const variants = {
    green: "bg-brand-green-light text-brand-green border border-brand-green-light/20",
    blue: "bg-blue-50 text-blue-700 border border-blue-100",
    gray: "bg-slate-100 text-slate-700 border border-slate-200",
    outline: "bg-transparent border border-slate-300 text-slate-700",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
