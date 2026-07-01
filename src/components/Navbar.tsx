import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, LogOut, ChevronDown, Sparkles, User, ShieldAlert } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  user: UserProfile | null;
  onLoginClick: () => void;
  onLogout: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({
  user,
  onLoginClick,
  onLogout,
  darkMode,
  onToggleTheme,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClose = () => setDropdownOpen(false);
    if (dropdownOpen) {
      window.addEventListener('click', handleClose);
    }
    return () => window.removeEventListener('click', handleClose);
  }, [dropdownOpen]);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/70 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0f172a]/50" id="nav-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Logo Brand */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#06B6D4] text-white shadow-md shadow-indigo-500/20">
            <span className="font-mono text-xl font-black tracking-tighter">W</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-sans text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-600 dark:from-white dark:to-slate-400">
                AgeWise
              </span>
              <span className="hidden sm:inline-block rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                v2.0
              </span>
            </div>
            <p className="hidden sm:block text-[10px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Smart Age Calculator
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Light/Dark Mode Switcher */}
          <button
            onClick={onToggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/50 text-slate-700 shadow-sm transition-all hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Toggle visual theme"
            id="theme-toggle-btn"
          >
            {darkMode ? (
              <Sun className="h-5 w-5 animate-spin-slow text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-indigo-600" />
            )}
          </button>

          {/* Authentication Section */}
          {user ? (
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/50 p-1.5 pr-3 shadow-sm transition-all hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900/40 dark:hover:bg-slate-800/80"
                id="profile-menu-trigger"
              >
                <img
                  src={user.picture}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 rounded-lg object-cover ring-2 ring-indigo-500/20"
                />
                <span className="hidden max-w-[100px] truncate text-sm font-medium text-slate-700 dark:text-slate-200 md:block">
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-64 origin-top-right rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-xl backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/95"
                    id="profile-dropdown"
                  >
                    <div className="px-3 py-2.5 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <img
                          src={user.picture}
                          alt={user.name}
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                            {user.name}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {user.email || 'Sandbox Account'}
                          </p>
                        </div>
                      </div>
                      {user.isSandbox && (
                        <div className="mt-2 flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                          <ShieldAlert className="h-3.5 w-3.5 flex-shrink-0" />
                          <span>Sandbox Mode (Google Skipped)</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        onLogout();
                        setDropdownOpen(false);
                      }}
                      className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
                      id="logout-btn"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="group flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/10 transition-all hover:opacity-95 active:scale-98"
              id="nav-login-btn"
            >
              <Sparkles className="h-4 w-4 text-purple-200 group-hover:animate-pulse" />
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
