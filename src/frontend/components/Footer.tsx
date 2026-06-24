import React from "react";
import { Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800 mt-auto py-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo Branding */}
          <div className="flex items-center gap-2 select-none">
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-brand-green/10 text-brand-green">
              <Globe className="w-4 h-4" />
            </div>
            <span className="text-base font-black text-slate-800 dark:text-slate-100 tracking-tight">
              Visa<span className="text-brand-green">Bridge</span>
            </span>
          </div>

          {/* Navigation Links and Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs text-slate-400 dark:text-slate-500">
            <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
              <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                Cookie Policy
              </a>
            </div>
            <span className="hidden sm:inline text-slate-205 dark:text-slate-800">|</span>
            <span>
              &copy; {currentYear} VisaBridge International
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
