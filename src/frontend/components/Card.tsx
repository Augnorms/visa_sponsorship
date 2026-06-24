import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "dark" | "flat" | "glass";
  hoverable?: boolean;
}

export function Card({
  children,
  variant = "default",
  hoverable = false,
  className = "",
  ...props
}: CardProps) {
  const baseStyles = "rounded-2xl transition-all duration-300 overflow-hidden";

  const variants = {
    default: "bg-white border border-slate-100 shadow-sm shadow-slate-100/50",
    flat: "bg-white border border-slate-200",
    dark: "bg-brand-dark text-white border border-brand-dark-hover",
    glass: "bg-white/80 backdrop-blur-md border border-white/20 shadow-lg",
  };

  const hoverStyles = hoverable
    ? variant === "dark"
      ? "hover:border-brand-green/30 hover:shadow-lg hover:shadow-brand-green/5"
      : "hover:border-slate-300 hover:shadow-md hover:shadow-slate-200/50"
    : "";

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  divider?: boolean;
}

export function CardHeader({
  children,
  divider = false,
  className = "",
  ...props
}: CardHeaderProps) {
  return (
    <div
      className={`px-6 py-5 ${
        divider ? "border-b border-slate-100" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CardBody({ children, className = "", ...props }: CardBodyProps) {
  return (
    <div className={`px-6 py-5 ${className}`} {...props}>
      {children}
    </div>
  );
}

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  divider?: boolean;
}

export function CardFooter({
  children,
  divider = false,
  className = "",
  ...props
}: CardFooterProps) {
  return (
    <div
      className={`px-6 py-5 bg-slate-50/50 ${
        divider ? "border-t border-slate-100" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
