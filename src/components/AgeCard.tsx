import { useState } from 'react';
import { Download, Share2, Sparkles, Calendar, Heart, Shield, Clock } from 'lucide-react';
import html2canvas from 'html2canvas';
import { AgeStats, UserProfile } from '../types';

interface AgeCardProps {
  stats: AgeStats;
  user: UserProfile | null;
}

export default function AgeCard({ stats, user }: AgeCardProps) {
  const [downloading, setDownloading] = useState(false);

  const userName = user ? user.name : 'Agewise Explorer';
  const userPicture = user ? user.picture : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120';
  const userTag = user?.isSandbox ? 'Sandbox Tester' : user ? 'Verified Member' : 'Guest Explorer';

  const handleDownload = async () => {
    const cardElement = document.getElementById('age-card-downloadable');
    if (!cardElement) return;

    setDownloading(true);

    try {
      // Delay slightly to ensure smooth rendering state
      await new Promise((resolve) => setTimeout(resolve, 200));

      const canvas = await html2canvas(cardElement, {
        useCORS: true, // Cross-origin for external images like Google avatars
        scale: 3, // Premium quality upscale
        backgroundColor: '#030712', // Strict fallback bg for dark mode export
        logging: false,
        width: cardElement.offsetWidth,
        height: cardElement.offsetHeight,
      });

      const imgData = canvas.toDataURL('image/png', 1.0);
      const downloadLink = document.createElement('a');
      downloadLink.download = `${userName.toLowerCase().replace(/\s+/g, '_')}_agewise_card.png`;
      downloadLink.href = imgData;
      downloadLink.click();
    } catch (err) {
      console.error('Error rendering high-quality PNG with html2canvas:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-center" id="shareable-card-component">
      {/* Container holding downloadable age card */}
      <div
        id="age-card-downloadable"
        className="relative w-full max-w-md overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-7 text-white shadow-2xl select-none border border-indigo-500/10"
      >
        {/* Holographic Glowing Orbs */}
        <div className="absolute -top-24 -left-24 h-56 w-56 rounded-full bg-indigo-500/20 blur-[80px]" />
        <div className="absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-cyan-500/20 blur-[80px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-44 w-44 rounded-full bg-purple-500/10 blur-[90px]" />

        {/* Decorative Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] rounded-[2.5rem]" />

        {/* Card Header Content */}
        <div className="relative flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 text-white shadow-sm shadow-indigo-500/30">
              <span className="font-mono text-sm font-black">W</span>
            </div>
            <div>
              <p className="text-xs font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300 uppercase">
                AGEWISE RECORD
              </p>
              <p className="text-[8px] font-mono tracking-wider text-slate-400 uppercase">
                SECURE LIFETIME DATA
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 border border-white/10 text-[9px] font-semibold text-indigo-300">
            <Shield className="h-3 w-3 text-cyan-400" />
            <span>AUTHENTICATED</span>
          </div>
        </div>

        {/* User profile picture & status */}
        <div className="relative flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-60 blur-sm" />
            <img
              src={userPicture}
              alt={userName}
              referrerPolicy="no-referrer"
              className="relative h-14 w-14 rounded-xl object-cover border border-white/20 ring-2 ring-black/40"
            />
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-tight text-white font-sans truncate max-w-[240px]">
              {userName}
            </h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`inline-block h-1.5 w-1.5 rounded-full ${user ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-300">
                {userTag}
              </span>
            </div>
          </div>
        </div>

        {/* Big exact age display */}
        <div className="relative mb-6">
          <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">
            EXACT TIMELINE AGE
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white/5 p-3.5 border border-white/10 backdrop-blur-sm shadow-sm">
              <span className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-200">
                {stats.years}
              </span>
              <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mt-1">
                Years
              </span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white/5 p-3.5 border border-white/10 backdrop-blur-sm shadow-sm">
              <span className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-200">
                {stats.months}
              </span>
              <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mt-1">
                Months
              </span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white/5 p-3.5 border border-white/10 backdrop-blur-sm shadow-sm">
              <span className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-200">
                {stats.days}
              </span>
              <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase mt-1">
                Days
              </span>
            </div>
          </div>
        </div>

        {/* Lifetime facts grid */}
        <div className="relative space-y-2.5">
          <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            LIFETIME SNAPSHOT
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {/* Fact 1: Total Days */}
            <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 border border-white/5 backdrop-blur-sm">
              <Clock className="h-4 w-4 text-cyan-400 flex-shrink-0" />
              <div>
                <p className="text-[8px] font-bold text-slate-400 tracking-wider uppercase">
                  DAYS LIVED
                </p>
                <p className="text-xs font-extrabold text-white">
                  {stats.totalDays.toLocaleString()} Days
                </p>
              </div>
            </div>

            {/* Fact 2: Birth Weekday */}
            <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 border border-white/5 backdrop-blur-sm">
              <Calendar className="h-4 w-4 text-indigo-400 flex-shrink-0" />
              <div>
                <p className="text-[8px] font-bold text-slate-400 tracking-wider uppercase">
                  WEEKDAY OF BIRTH
                </p>
                <p className="text-xs font-extrabold text-white">
                  {stats.birthWeekday}
                </p>
              </div>
            </div>

            {/* Fact 3: Zodiac Sign */}
            <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 border border-white/5 backdrop-blur-sm">
              <span className="text-base leading-none flex-shrink-0">{stats.zodiacIcon}</span>
              <div>
                <p className="text-[8px] font-bold text-slate-400 tracking-wider uppercase">
                  ZODIAC SIGN
                </p>
                <p className="text-xs font-extrabold text-white">
                  {stats.zodiacSign}
                </p>
              </div>
            </div>

            {/* Fact 4: Days to next Birthday */}
            <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 border border-white/5 backdrop-blur-sm">
              <Heart className="h-4 w-4 text-pink-400 flex-shrink-0" />
              <div>
                <p className="text-[8px] font-bold text-slate-400 tracking-wider uppercase">
                  NEXT BIRTHDAY
                </p>
                <p className="text-xs font-extrabold text-white">
                  {stats.daysToBirthday === 0 ? '🎂 Happy Birthday!' : `${stats.daysToBirthday} Days`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Card Footer branding */}
        <div className="relative mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[8px] font-mono tracking-wider text-slate-500">
          <span>PLATFORM VERIFIED • 2026</span>
          <span className="text-indigo-400 font-bold uppercase">agewise.app</span>
        </div>
      </div>

      {/* Controller Buttons */}
      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 transition-all hover:bg-indigo-500 disabled:opacity-50"
          id="download-card-button"
        >
          {downloading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Generating PNG...</span>
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              <span>Download Age Card</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
