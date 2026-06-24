import React, { useState, useRef } from "react";
import Button from "./Button";
import { Globe, Bell, Menu, X, Sun, Moon, User, Settings, LogOut, Upload } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/frontend/context/ThemeContext";

interface HeaderProps {
  activeTab?: "search" | "companies" | "resources" | "dashboard";
  onTabChange?: (tab: "search" | "companies" | "resources" | "dashboard") => void;
  hasNotification?: boolean;
  isLoggedIn?: boolean;
  userAvatarUrl?: string;
  onAvatarChange?: (url: string | undefined) => void;
}



export default function Header({
  activeTab = "search",
  onTabChange,
  hasNotification = true,
  isLoggedIn = false,
  userAvatarUrl,
  onAvatarChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [showAvatarEdit, setShowAvatarEdit] = useState(false);
  const [inputUrl, setInputUrl] = useState(userAvatarUrl || "");
  const { theme, toggleTheme } = useTheme();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const mobileFileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onAvatarChange?.(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const navLinks = isLoggedIn
    ? [
        { id: "search" as const, label: "Find Jobs", href: "/" },
        { id: "resources" as const, label: "Relocation Guides", href: "/#resources" },
      ]
    : [
        { id: "search" as const, label: "Search", href: "/" },
        { id: "companies" as const, label: "Companies", href: "/#companies" },
        { id: "resources" as const, label: "Resources", href: "/#resources" },
      ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-slate-900/95 border-b border-slate-100/80 dark:border-slate-800/80 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo */}
          <div className="flex items-center gap-2 cursor-pointer select-none">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-green/10 text-brand-green">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-lg font-black text-slate-850 dark:text-slate-100 tracking-tight">
              Visa<span className="text-brand-green">Bridge</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    if (onTabChange) {
                      e.preventDefault();
                      onTabChange(link.id);
                    }
                  }}
                  className={`group relative py-1 text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-brand-green"
                      : "text-slate-500 hover:text-slate-850 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {link.label}
                  {/* Underline animation */}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-brand-green rounded-full transition-all duration-300 origin-left ${
                      isActive
                        ? "w-full scale-x-100 opacity-100"
                        : "w-full scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-650 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Notification Bell */}
            <button className="relative p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer">
              <Bell className="w-5 h-5" />
              {hasNotification && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-green border-2 border-white dark:border-slate-900 animate-pulse" />
              )}
            </button>

            {/* Auth or Profile Buttons */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setProfileDropdownOpen(!profileDropdownOpen);
                    setShowAvatarEdit(false);
                  }}
                  className="flex items-center gap-1.5 p-0.5 rounded-full border border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 bg-slate-50/55 dark:bg-slate-900/55 cursor-pointer focus:outline-none transition-all overflow-hidden"
                  aria-label="User menu"
                >
                  {userAvatarUrl ? (
                    <img
                      src={userAvatarUrl}
                      alt="User avatar"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-brand-green text-white flex items-center justify-center font-bold text-xs shadow-sm">
                      AM
                    </div>
                  )}
                </button>

                {/* Dropdown Menu (White background in both light and dark modes) */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2.5 w-48 bg-white border border-slate-200 rounded-xl shadow-xl p-1.5 flex flex-col gap-0.5 z-50">
                    <div className="px-3 py-2 border-b border-slate-100 flex flex-col gap-0.5">
                      <span className="text-xs font-bold text-slate-800 leading-tight">
                        Alex Mercer
                      </span>
                      <span className="text-[10px] text-slate-450 font-normal leading-normal">
                        alex.mercer@example.com
                      </span>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <User className="w-4 h-4 text-slate-405" />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => setShowAvatarEdit(!showAvatarEdit)}
                      className={`flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer w-full text-left focus:outline-none ${
                        showAvatarEdit ? "bg-slate-55 text-brand-green" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      Change Avatar
                    </button>
                    {showAvatarEdit && (
                      <div className="mx-1.5 my-1 p-2 bg-slate-50 rounded-xl flex flex-col gap-2 border border-slate-100/80">
                        <div className="flex flex-col gap-1">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Upload Image</span>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => fileInputRef.current?.click()}
                              className="flex-1 py-1.5 bg-slate-150 hover:bg-slate-200 border border-slate-350 text-slate-700 text-[10px] font-bold rounded flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              From Explorer
                            </button>
                            {userAvatarUrl && (
                              <button
                                onClick={() => onAvatarChange?.(undefined)}
                                className="px-3.5 py-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 text-[10px] font-bold rounded cursor-pointer transition-all shrink-0 bg-white"
                              >
                                Clear
                              </button>
                            )}
                          </div>
                          <input
                            type="file"
                            ref={fileInputRef}
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </div>
                      </div>
                    )}
                    <Link
                      href="/"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer border-t border-slate-100 mt-1 pt-2.5"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/auth">
                  <Button variant="outline" size="sm" className="font-bold tracking-wide">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth?signup=true">
                  <Button variant="primary" size="sm" className="font-bold tracking-wide">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-650 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>

            <button className="relative p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors">
              <Bell className="w-5 h-5" />
              {hasNotification && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-green border-2 border-white dark:border-slate-900" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 py-4 px-6 flex flex-col gap-4 shadow-inner">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    if (onTabChange) {
                      e.preventDefault();
                      onTabChange(link.id);
                    }
                    setMobileMenuOpen(false);
                  }}
                  className={`group relative inline-block py-1 text-sm font-semibold transition-colors self-start cursor-pointer ${
                    isActive ? "text-brand-green" : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {link.label}
                  {/* Underline animation */}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-brand-green rounded-full transition-all duration-300 origin-left ${
                      isActive
                        ? "w-full scale-x-100 opacity-100"
                        : "w-full scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
          {isLoggedIn ? (
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col gap-3">
              <div className="flex items-center gap-3 px-1.5 py-1">
                {userAvatarUrl ? (
                  <img
                    src={userAvatarUrl}
                    alt="User avatar"
                    className="w-10 h-10 rounded-full object-cover border border-slate-100 dark:border-slate-800"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-brand-green text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    AM
                  </div>
                )}
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-bold text-slate-850 dark:text-slate-200 leading-tight">
                    Alex Mercer
                  </span>
                  <span className="text-[10px] text-slate-450 dark:text-slate-500 font-normal leading-normal">
                    alex.mercer@example.com
                  </span>
                </div>
              </div>
              
              {/* Mobile Quick Photo Selector */}
              <div className="px-1.5 flex flex-col gap-2 border-t border-slate-100/50 dark:border-slate-800/50 pt-2.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Change Profile Photo
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => mobileFileInputRef.current?.click()}
                    className="flex-1 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-bold rounded flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload from Explorer
                  </button>
                  {userAvatarUrl && (
                    <button
                      onClick={() => onAvatarChange?.(undefined)}
                      className="px-3.5 py-1.5 border border-rose-200 text-rose-600 dark:text-rose-400 dark:hover:bg-rose-950/20 hover:bg-rose-50 text-[10px] font-bold rounded cursor-pointer transition-all shrink-0"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <input
                  type="file"
                  ref={mobileFileInputRef}
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
              
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="w-full">
                <Button variant="outline" size="md" className="w-full font-bold">
                  Dashboard
                </Button>
              </Link>
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="w-full">
                <Button variant="ghost" size="md" className="w-full font-bold text-rose-600 dark:text-rose-400">
                  Sign Out
                </Button>
              </Link>
            </div>
          ) : (
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col gap-3">
              <Link href="/auth" className="w-full">
                <Button variant="outline" size="md" className="w-full font-bold">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth?signup=true" className="w-full">
                <Button variant="primary" size="md" className="w-full font-bold">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
