import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  User,
  Mail,
  Lock,
  ArrowRight,
  Sun,
  Moon,
  Info
} from 'lucide-react';
import { UserProfile } from '../types';

interface LoginPageProps {
  onLoginSuccess: (user: UserProfile) => void;
  onGoogleLoginClick: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

const AVATARS = [
  { id: '1', url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120', label: 'Gautham' },
  { id: '2', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120', label: 'Olivia' },
  { id: '3', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120', label: 'Sophia' },
  { id: '4', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120', label: 'Marcus' },
];

export default function LoginPage({
  onLoginSuccess,
  onGoogleLoginClick,
  darkMode,
  onToggleTheme
}: LoginPageProps) {
  const [name, setName] = useState('Gautham Ravichandran');
  const [email, setEmail] = useState('ghoutham.ravichandran@gmail.com');
  const [password, setPassword] = useState('password123');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].url);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate small login duration for premium feeling
    setTimeout(() => {
      onLoginSuccess({
        name: name.trim() || 'Gautham Ravichandran',
        email: email.trim() || 'ghoutham.ravichandran@gmail.com',
        picture: selectedAvatar,
        isSandbox: true
      });
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-[#0f172a] dark:text-slate-100 font-sans transition-colors duration-300 relative overflow-hidden flex flex-col justify-between">
      {/* Radiant Glow Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(79,70,229,0.12),transparent_60%)] pointer-events-none" />
      <div className="pointer-events-none absolute top-20 left-1/4 h-[400px] w-[400px] rounded-full bg-indigo-500/5 blur-[100px] dark:bg-indigo-600/5" />
      <div className="pointer-events-none absolute bottom-20 right-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[100px] dark:bg-cyan-600/5" />

      {/* Top Header Navigation */}
      <nav className="relative z-10 px-6 py-4 flex justify-between items-center border-b border-slate-200/80 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-[#0f172a]/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-[#4F46E5] to-[#06B6D4] rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/15">
            W
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
            AgeWise
          </span>
        </div>

        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:bg-slate-800 transition-all cursor-pointer"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="h-4.5 w-4.5 text-amber-400" /> : <Moon className="h-4.5 w-4.5" />}
        </button>
      </nav>

      {/* Middle Login Card Area */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white/60 p-8 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-slate-900/40"
        >
          {/* Tag and Logo Heading */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-2.5 py-1 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 mb-3">
              <Sparkles className="h-3 w-3" />
              <span>PREMIUM LIFESPAN ANALYTICS</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Welcome back
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed max-w-sm mx-auto">
              Please enter your coordinates below to access your fully calculated lifetime timeline and custom assets.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name Field */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Gautham Ravichandran"
                  className="w-full text-xs rounded-xl border border-slate-200/80 bg-white/70 pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-950/40 dark:text-white transition-all"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ghoutham.ravichandran@gmail.com"
                  className="w-full text-xs rounded-xl border border-slate-200/80 bg-white/70 pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-950/40 dark:text-white transition-all"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full text-xs rounded-xl border border-slate-200/80 bg-white/70 pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-950/40 dark:text-white transition-all"
                  required
                />
              </div>
            </div>

            {/* Choose Avatar Grid Selector */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                Select Profile Avatar
              </label>
              <div className="flex gap-3 justify-center items-center">
                {AVATARS.map((avatar) => (
                  <button
                    key={avatar.id}
                    type="button"
                    onClick={() => setSelectedAvatar(avatar.url)}
                    className={`w-11 h-11 rounded-full overflow-hidden border-2 transition-all p-0.5 ${
                      selectedAvatar === avatar.url
                        ? 'border-indigo-600 scale-105 shadow-md shadow-indigo-500/25'
                        : 'border-transparent hover:scale-105 opacity-70 hover:opacity-100'
                    }`}
                    title={avatar.label}
                  >
                    <img src={avatar.url} alt={avatar.label} className="w-full h-full rounded-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/15 hover:opacity-95 transition-all cursor-pointer disabled:opacity-75"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <span>Sign In & Unlock Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Social Sign-in Option fallback */}
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/5 text-center">
            <button
              onClick={onGoogleLoginClick}
              className="inline-flex items-center gap-2 text-[11px] font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" width="24" height="24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Or sign in with Google Account
            </button>
          </div>
        </motion.div>
      </main>

      {/* Footer Info bar */}
      <footer className="relative z-10 py-5 text-center border-t border-slate-200 bg-white/50 backdrop-blur-sm dark:border-white/5 dark:bg-[#0f172a]/40">
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500">
          <Info className="h-3 w-3 text-indigo-500" />
          <span>Calculations performed securely in local browser memory with calendar date precision.</span>
        </div>
      </footer>
    </div>
  );
}
