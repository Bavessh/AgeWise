import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Sparkles,
  ArrowRight,
  Shield,
  HelpCircle,
  Clock,
  Heart,
  RotateCcw,
  User,
  ExternalLink,
  ChevronRight,
  Info,
  Award,
  BookOpen,
  MousePointerClick,
  Copy,
  Check
} from 'lucide-react';

import Navbar from './components/Navbar';
import AgeCard from './components/AgeCard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import FAQSection from './components/FAQSection';
import LoginPage from './components/LoginPage';
import { UserProfile, AgeStats } from './types';
import { calculateAge } from './utils/ageCalculator';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('agewise_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [birthDateInput, setBirthDateInput] = useState('');
  const [calculatedStats, setCalculatedStats] = useState<AgeStats | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState<'dev' | 'shared' | null>(null);

  // References for smooth scrolling
  const calculatorRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Dark/Light theme logic
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('agewise_dark_mode');
    if (saved !== null) {
      return saved === 'true';
    }
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('agewise_dark_mode', String(darkMode));
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  // Listen for Google OAuth callback message from popup
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Security origin verification
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }

      if (event.data?.type === 'OAUTH_AUTH_SUCCESS' && event.data?.user) {
        const loggedUser: UserProfile = {
          ...event.data.user,
          isSandbox: false
        };
        setUser(loggedUser);
        localStorage.setItem('agewise_user', JSON.stringify(loggedUser));
        setAuthModalOpen(false);
      } else if (event.data?.type === 'OAUTH_AUTH_FAILURE') {
        alert(`Google Authentication Failed: ${event.data.error || 'Unknown Error'}`);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleLoginClick = async () => {
    try {
      const res = await fetch('/api/auth/url');
      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();

      if (data.configured && data.url) {
        // Open google oauth popup
        const width = 580;
        const height = 650;
        const left = window.screen.width / 2 - width / 2;
        const top = window.screen.height / 2 - height / 2;
        
        const popup = window.open(
          data.url,
          'google_oauth_popup',
          `width=${width},height=${height},top=${top},left=${left},status=no,resizable=yes,scrollbars=yes`
        );
        if (!popup) {
          alert('Popup blocked. Please enable popups to sign in with Google.');
        }
      } else {
        // Prompt instructions/sandbox setup modal
        setAuthModalOpen(true);
      }
    } catch (err) {
      console.error('Failed to initiate login url:', err);
      setAuthModalOpen(true);
    }
  };

  const handleSandboxLogin = () => {
    const sandboxUser: UserProfile = {
      name: 'Gautham Ravichandran',
      email: 'ghoutham.ravichandran@gmail.com',
      picture: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120',
      isSandbox: true
    };
    setUser(sandboxUser);
    localStorage.setItem('agewise_user', JSON.stringify(sandboxUser));
    setAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('agewise_user');
  };

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    if (!birthDateInput) {
      setValidationError('Please select your date of birth first.');
      return;
    }

    try {
      const stats = calculateAge(birthDateInput);
      setCalculatedStats(stats);
      setValidationError(null);

      // Scroll to results cleanly after state updates
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      setValidationError(err.message || 'An error occurred during calculation.');
      setCalculatedStats(null);
    }
  };

  const resetCalculator = () => {
    setBirthDateInput('');
    setCalculatedStats(null);
    setValidationError(null);
    calculatorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyToClipboard = (text: string, type: 'dev' | 'shared') => {
    navigator.clipboard.writeText(text);
    setCopiedLink(type);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  // Google OAuth Config URLs
  const devUrl = 'https://ais-dev-zmbwxrmmagm6pkm4qakjyi-441956088504.asia-southeast1.run.app/auth/callback';
  const sharedUrl = 'https://ais-pre-zmbwxrmmagm6pkm4qakjyi-441956088504.asia-southeast1.run.app/auth/callback';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-[#0f172a] dark:text-slate-100 font-sans">
      {!user ? (
        <LoginPage
          onLoginSuccess={(sandboxUser) => {
            setUser(sandboxUser);
            localStorage.setItem('agewise_user', JSON.stringify(sandboxUser));
          }}
          onGoogleLoginClick={handleLoginClick}
          darkMode={darkMode}
          onToggleTheme={toggleTheme}
        />
      ) : (
        <>
          {/* Navigation Header */}
          <Navbar
            user={user}
            onLoginClick={handleLoginClick}
            onLogout={handleLogout}
            darkMode={darkMode}
            onToggleTheme={toggleTheme}
          />

      {/* Main Container */}
      <main className="relative overflow-hidden">
        {/* Bento Grid Theme Radial Highlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(79,70,229,0.15),transparent_60%)] pointer-events-none" />

        {/* Ambient Glowing Background Accents */}
        <div className="pointer-events-none absolute top-20 left-1/4 h-[500px] w-[500px] rounded-full bg-indigo-400/10 blur-[120px] dark:bg-indigo-600/5" />
        <div className="pointer-events-none absolute top-[800px] right-1/4 h-[600px] w-[600px] rounded-full bg-purple-400/10 blur-[130px] dark:bg-purple-600/5" />

        {/* 1. Hero Section */}
        <section className="relative px-4 pt-20 pb-16 sm:px-6 lg:px-8 lg:pt-28 text-center" id="hero-section">
          <div className="mx-auto max-w-4xl">
            {/* Tagline */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Premium Portfolio Showcase Piece</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-slate-900 dark:text-white font-sans">
              Know More Than{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400">
                Just Your Age
              </span>
            </h1>

            {/* Subtext */}
            <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              Discover your life journey through beautiful analytics and personalized insights. AgeWise provides detailed calculations, timeline milestones, and premium downloadable cards.
            </p>

            {/* Action Call to Action */}
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => calculatorRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-1.5 rounded-2xl bg-slate-905 px-6 py-4 text-base font-semibold text-white shadow-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 transition-all active:scale-98"
                id="hero-get-started"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>

              {!user && (
                <button
                  onClick={handleLoginClick}
                  className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-6 py-4 text-base font-semibold text-slate-700 shadow-md backdrop-blur-sm hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:bg-slate-800 transition-all active:scale-98"
                  id="hero-google-login"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" width="24" height="24">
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
                  Sign in with Google
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 2. Features Grid Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-white/5" id="features-section">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
              Engineered with High-End Features
            </h2>
            <p className="mt-3 text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Everything you need for an interactive life journey audit, packed into a professional portfolio-grade experience.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5" id="features-grid">
            {/* Card 1 */}
            <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 shadow-sm backdrop-blur-sm hover:border-indigo-500/50 hover:shadow-md transition-all dark:border-white/5 dark:bg-slate-900/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-4">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Smart Calculation</h3>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Calculates exact age in years, months, and days alongside live timezone details.
              </p>
            </div>
            {/* Card 2 */}
            <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 shadow-sm backdrop-blur-sm hover:border-purple-500/50 hover:shadow-md transition-all dark:border-white/5 dark:bg-slate-900/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 mb-4">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Interactive Analytics</h3>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Dual responsive Chart.js widgets showcasing life journey ratios and number breakdowns.
              </p>
            </div>
            {/* Card 3 */}
            <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 shadow-sm backdrop-blur-sm hover:border-cyan-500/50 hover:shadow-md transition-all dark:border-white/5 dark:bg-slate-900/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 mb-4">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Shareable Cards</h3>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Render and export high-resolution PNG image captures with custom metadata in 1-click.
              </p>
            </div>
            {/* Card 4 */}
            <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 shadow-sm backdrop-blur-sm hover:border-emerald-500/50 hover:shadow-md transition-all dark:border-white/5 dark:bg-slate-900/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-4">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Google Login</h3>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Fully functional secure OAuth 2.0 framework with popup listener protocols.
              </p>
            </div>
            {/* Card 5 */}
            <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 shadow-sm backdrop-blur-sm hover:border-amber-500/50 hover:shadow-md transition-all dark:border-white/5 dark:bg-slate-900/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 mb-4">
                <HelpCircle className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Smart FAQ</h3>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Accordion layout with live, real-time query string parsing and filter indexes.
              </p>
            </div>
          </div>
        </section>

        {/* 3. How It Works Section */}
        <section className="bg-slate-100/40 py-16 dark:bg-slate-900/10 border-t border-slate-100 dark:border-white/5" id="how-it-works-section">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
                Three Simple Steps
              </h2>
              <p className="mt-3 text-base text-slate-500 dark:text-slate-400">
                How AgeWise maps your life statistics in seconds.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 max-w-4xl mx-auto" id="steps-grid">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 font-mono text-lg font-bold text-white shadow-lg shadow-indigo-500/20">
                  1
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">Enter Your Birth Date</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[240px]">
                  Pick your exact date of birth in the smart date picker below. Future dates are blocked.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-600 font-mono text-lg font-bold text-white shadow-lg shadow-purple-500/20">
                  2
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">Explore Your Statistics</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[240px]">
                  Analyze exact lived years, months, days, total hours, zodiac sign, and custom Chart.js models.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 font-mono text-lg font-bold text-white shadow-lg shadow-cyan-500/20">
                  3
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">Download Age Card</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[240px]">
                  Generate a beautiful glassmorphic social share card displaying your milestones, and save as PNG.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Age Calculator Form Section */}
        <section
          ref={calculatorRef}
          className="mx-auto max-w-xl px-4 py-16 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-white/5 scroll-mt-20"
          id="calculator-section"
        >
          <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 shadow-lg backdrop-blur-md dark:border-white/5 dark:bg-slate-900/40 relative overflow-hidden">
            {/* Form Title */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
                Calculate Your Age
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Select your date of birth to reveal your timeline metrics
              </p>
            </div>

            {/* Error Message */}
            {validationError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 flex items-start gap-2.5 rounded-xl bg-rose-50 border border-rose-200 dark:bg-rose-950/20 dark:border-rose-900/40 p-3.5 text-xs text-rose-600 dark:text-rose-400"
                id="validation-error-alert"
              >
                <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <p className="font-semibold">{validationError}</p>
              </motion.div>
            )}

            <form onSubmit={handleCalculate} className="space-y-4" id="calculator-form">
              <div>
                <label
                  htmlFor="birthdate"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
                >
                  Date of Birth
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id="birthdate"
                    value={birthDateInput}
                    onChange={(e) => setBirthDateInput(e.target.value)}
                    max={new Date().toISOString().split('T')[0]} // Front-end blocking of future dates
                    className="w-full rounded-2xl border border-slate-200 bg-white/50 px-4 py-3.5 text-sm text-slate-900 shadow-sm outline-none outline-0 transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-900/20 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-900"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  className="flex-grow flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/10 transition-all hover:bg-indigo-500 active:scale-98 cursor-pointer"
                  id="calculate-submit-btn"
                >
                  <Sparkles className="h-4 w-4" />
                  Calculate Exact Age
                </button>

                {(birthDateInput || calculatedStats) && (
                  <button
                    type="button"
                    onClick={resetCalculator}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:bg-slate-800 transition-all cursor-pointer"
                    id="reset-calculator-btn"
                    title="Reset form"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* 5. Age Stats & Dashboard & Card Results Block */}
        <AnimatePresence>
          {calculatedStats && (
            <motion.div
              ref={resultsRef}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.5 }}
              className="scroll-mt-16 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-t border-slate-100 dark:border-white/5 space-y-8"
              id="results-container"
            >
              {/* Detailed Age Calculation Bento Grid Header */}
              <div className="text-center mb-8">
                <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans sm:text-4xl">
                  Your Life Journey Dashboard
                </h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Comprehensive lifespan metrics, custom assets, and charts relative to {calculatedStats.birthDateString}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" id="bento-dashboard-grid">
                {/* Left Area (lg:col-span-8): Main statistics and analytics */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                  
                  {/* Hero Exact Age Display Card */}
                  <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 flex flex-col sm:flex-row items-center justify-around gap-6">
                    <div className="text-center flex-1">
                      <p className="text-6xl font-black text-indigo-600 dark:text-indigo-400 leading-none font-sans">
                        {calculatedStats.years}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-400 uppercase tracking-widest mt-2 font-bold">
                        Years
                      </p>
                    </div>
                    <div className="hidden sm:block h-12 w-px bg-slate-200 dark:bg-white/10"></div>
                    <div className="text-center flex-1">
                      <p className="text-6xl font-black text-purple-600 dark:text-purple-400 leading-none font-sans">
                        {calculatedStats.months.toString().padStart(2, '0')}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-400 uppercase tracking-widest mt-2 font-bold">
                        Months
                      </p>
                    </div>
                    <div className="hidden sm:block h-12 w-px bg-slate-200 dark:bg-white/10"></div>
                    <div className="text-center flex-1">
                      <p className="text-6xl font-black text-cyan-600 dark:text-cyan-400 leading-none font-sans">
                        {calculatedStats.days.toString().padStart(2, '0')}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-400 uppercase tracking-widest mt-2 font-bold">
                        Days
                      </p>
                    </div>
                  </div>

                  {/* Secondary stats row: Zodiac, Countdown, Weekday */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {/* Zodiac Sign */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 flex flex-col justify-between">
                      <span className="text-[10px] uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-bold">
                        Zodiac Sign
                      </span>
                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <p className="text-xl font-bold text-slate-800 dark:text-white">
                            {calculatedStats.zodiacSign}
                          </p>
                          <p className="text-[9px] text-slate-400 uppercase mt-0.5">
                            Astrological star sign
                          </p>
                        </div>
                        <span className="text-3xl filter drop-shadow">{calculatedStats.zodiacIcon}</span>
                      </div>
                    </div>

                    {/* Next Birthday */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 flex flex-col justify-between">
                      <span className="text-[10px] uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-bold">
                        Next Birthday
                      </span>
                      <div className="mt-4">
                        <p className="text-xl font-bold text-slate-800 dark:text-white">
                          {calculatedStats.daysToBirthday === 0 ? (
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-500 animate-pulse">
                              🎂 TODAY!
                            </span>
                          ) : (
                            `In ${calculatedStats.daysToBirthday} Days`
                          )}
                        </p>
                        <p className="text-[9px] text-slate-400 uppercase mt-0.5 truncate">
                          Until {calculatedStats.nextBirthdayDate}
                        </p>
                      </div>
                    </div>

                    {/* Birth Weekday */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 flex flex-col justify-between">
                      <span className="text-[10px] uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-bold">
                        Birth Weekday
                      </span>
                      <div className="mt-4">
                        <p className="text-xl font-bold text-slate-800 dark:text-white">
                          {calculatedStats.birthWeekday}
                        </p>
                        <p className="text-[9px] text-slate-400 uppercase mt-0.5">
                          Born on this day of week
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Snapshots metrics (Months, Weeks, Days, Hours) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="micro-snapshots-grid-bento">
                    <div className="rounded-xl bg-white/40 border border-slate-200/50 p-4 dark:bg-white/5 dark:border-white/5 flex flex-col justify-between backdrop-blur-sm">
                      <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase">LIVED MONTHS</span>
                      <span className="text-lg font-extrabold text-slate-800 dark:text-white mt-1">
                        {calculatedStats.totalMonths.toLocaleString()}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/40 border border-slate-200/50 p-4 dark:bg-white/5 dark:border-white/5 flex flex-col justify-between backdrop-blur-sm">
                      <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase">LIVED WEEKS</span>
                      <span className="text-lg font-extrabold text-slate-800 dark:text-white mt-1">
                        {calculatedStats.totalWeeks.toLocaleString()}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/40 border border-slate-200/50 p-4 dark:bg-white/5 dark:border-white/5 flex flex-col justify-between backdrop-blur-sm">
                      <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase">LIVED DAYS</span>
                      <span className="text-lg font-extrabold text-slate-800 dark:text-white mt-1">
                        {calculatedStats.totalDays.toLocaleString()}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/40 border border-slate-200/50 p-4 dark:bg-white/5 dark:border-white/5 flex flex-col justify-between backdrop-blur-sm">
                      <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase">LIVED HOURS</span>
                      <span className="text-lg font-semibold text-slate-800 dark:text-white mt-1 font-mono text-xs sm:text-sm">
                        {calculatedStats.totalHours.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Analytics Section: Charts */}
                  <div className="space-y-4">
                    <div className="text-left">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Interactive Analytics</h4>
                    </div>
                    <AnalyticsDashboard stats={calculatedStats} darkMode={darkMode} />
                  </div>

                </div>

                {/* Right Area (lg:col-span-4): Shareable Holographic card & controls */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                  
                  {/* Shareable Card Box */}
                  <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 flex flex-col justify-between flex-grow">
                    <div className="mb-4">
                      <span className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 rounded text-[9px] font-bold uppercase tracking-wider">
                        Shareable Age Card
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        Export as high-resolution PNG image
                      </p>
                    </div>
                    <div className="flex-grow flex items-center justify-center">
                      <AgeCard stats={calculatedStats} user={user} />
                    </div>
                  </div>

                  {/* System Status and Standards details */}
                  <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 flex flex-col gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-white">
                        System Status: <span className="text-emerald-500 dark:text-emerald-400">Connected</span>
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      All metrics are securely calculated in local browser storage utilizing precise astronomical Gregorian calendar calculations.
                    </p>
                  </div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 6. FAQ Accordion Section */}
        <FAQSection />
      </main>

      {/* 7. Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-white/5 dark:bg-slate-950 py-12 transition-colors duration-300" id="agewise-footer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <span className="font-mono text-sm font-black">W</span>
            </div>
            <span className="font-sans font-bold text-slate-950 dark:text-white text-base">AgeWise</span>
          </div>

          <p className="text-xs text-slate-400 text-center sm:text-right font-medium">
            &copy; 2026 AgeWise. Calculated with perfect Leap Year precision. Developed for portfolio reference.
          </p>
        </div>
      </footer>
      </>
      )}

      {/* 8. Google OAuth Config & Sandbox Selector Modal */}
      <AnimatePresence>
        {authModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAuthModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-slate-900 text-slate-900 dark:text-white"
              id="oauth-config-modal"
            >
              <div className="flex flex-col gap-6">
                {/* Heading */}
                <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
                  <h3 className="text-xl font-bold font-sans">Configure Google OAuth & Sandbox Mode</h3>
                  <p className="text-xs text-slate-500 mt-1 dark:text-slate-400">
                    To use real Google Login, you must configure Google Cloud credentials in AI Studio Secrets. Alternatively, you can enter immediately using our pre-populated Sandbox Mode.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Left Column: Google OAuth setup guide */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                      <BookOpen className="h-4.5 w-4.5" />
                      <h4 className="font-bold text-sm uppercase tracking-wider">Google OAuth Setup</h4>
                    </div>

                    <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                      <p>
                        1. Create a project at the{' '}
                        <a
                          href="https://console.cloud.google.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 underline dark:text-indigo-400 inline-flex items-center gap-0.5"
                        >
                          Google Cloud Console
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </p>
                      <p>2. Set up the OAuth consent screen (scopes: `profile`, `email`, `openid`)</p>
                      <p>3. Add these **Authorized Redirect URIs** to your OAuth Client credentials:</p>

                      {/* Developer URI */}
                      <div className="rounded-lg bg-slate-100 dark:bg-slate-950 p-2.5 space-y-1 border border-slate-200/50 dark:border-white/5">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-[9px] uppercase tracking-wider text-slate-400">
                            Development URI
                          </span>
                          <button
                            onClick={() => copyToClipboard(devUrl, 'dev')}
                            className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold hover:opacity-85 inline-flex items-center gap-0.5"
                          >
                            {copiedLink === 'dev' ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-500" />
                                <span className="text-emerald-500">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="font-mono text-[9px] break-all text-slate-500 dark:text-slate-400">
                          {devUrl}
                        </p>
                      </div>

                      {/* Production URI */}
                      <div className="rounded-lg bg-slate-100 dark:bg-slate-950 p-2.5 space-y-1 border border-slate-200/50 dark:border-white/5">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-[9px] uppercase tracking-wider text-slate-400">
                            Shared URI
                          </span>
                          <button
                            onClick={() => copyToClipboard(sharedUrl, 'shared')}
                            className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold hover:opacity-85 inline-flex items-center gap-0.5"
                          >
                            {copiedLink === 'shared' ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-500" />
                                <span className="text-emerald-500">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="font-mono text-[9px] break-all text-slate-500 dark:text-slate-400">
                          {sharedUrl}
                        </p>
                      </div>

                      <p>
                        4. Register the client values under **GOOGLE_CLIENT_ID** and **GOOGLE_CLIENT_SECRET** in the Secrets tab (lower-left menu in AI Studio).
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Sandbox bypass mode */}
                  <div className="flex flex-col justify-between rounded-2xl bg-indigo-50/50 p-5 dark:bg-slate-950/40 border border-indigo-200/40 dark:border-white/5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                        <User className="h-5 w-5" />
                        <h4 className="font-bold text-sm uppercase tracking-wider">Instant Sandbox</h4>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        Do you want to preview the applet immediately without setting up GCP credentials?
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Our Developer Sandbox instantly authenticates you with a mock portfolio profile, letting you review your customizable shareable age cards, lifetime analytics, and age metrics right away.
                      </p>
                    </div>

                    <div className="pt-6">
                      <button
                        onClick={handleSandboxLogin}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 text-sm font-semibold text-white shadow-md hover:opacity-95 transition-all"
                        id="modal-sandbox-bypass-btn"
                      >
                        <MousePointerClick className="h-4 w-4" />
                        Launch Sandbox Mode
                      </button>
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => setAuthModalOpen(false)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-all cursor-pointer"
                  >
                    Close Setup Instructions
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
