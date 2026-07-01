import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, HelpCircle, HelpCircle as HelpIcon, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';

const FAQs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How is age calculated?',
    answer: 'Age is calculated by determining the exact difference in years, months, and days between your date of birth and today. It handles the exact days in each month of your timeline and calculates leap years accurately, ensuring precise results down to the total hours you have lived.',
  },
  {
    id: 'faq-2',
    question: 'Is my Google account information secure?',
    answer: 'Yes, absolutely. We use Google OAuth 2.0 to securely authenticate you. The application only accesses basic public profile details (your name, email address, and profile picture) to personalize your dashboard and generate your downloadable card. We never access your password, credentials, or Google Drive.',
  },
  {
    id: 'faq-3',
    question: 'Why do I need to sign in?',
    answer: 'Signing in allows us to customize your experience. It automatically populates your name and profile picture on your beautiful, downloadable Age Card, and tracks your life analytics securely. If you don\'t want to sign in with Google, you can use our "Sandbox Login" to test all features instantly!',
  },
  {
    id: 'faq-4',
    question: 'Can I download my age card?',
    answer: 'Yes! Once you calculate your age, a shareable Age Card is generated on your screen. You can click the "Download Card" button to save it as a high-quality PNG image directly to your device. It leverages html2canvas to render the gorgeous gradients and glassmorphic card perfectly.',
  },
  {
    id: 'faq-5',
    question: 'How accurate are the calculations?',
    answer: 'The calculations are 100% mathematically accurate. They take into account the varying lengths of calendar months (e.g., 28, 30, or 31 days) and the precise inclusion of leap years (like February 29) during the entire span of your lifetime.',
  },
  {
    id: 'faq-6',
    question: 'Does the application work on mobile devices?',
    answer: 'Yes, AgeWise is designed using a mobile-first responsive layout. It works flawlessly on smartphones, tablets, and desktop computers. You can calculate, view charts, and download your personalized age card directly from your mobile browser.',
  },
  {
    id: 'faq-7',
    question: 'Is dark mode supported?',
    answer: 'Yes! AgeWise features seamless dark and light modes. It automatically detects your device\'s system preferences on startup, lets you switch themes with a smooth transition, and saves your preference locally so it persists the next time you visit.',
  },
  {
    id: 'faq-8',
    question: 'Is my data stored permanently?',
    answer: 'No, we value your privacy. AgeWise is designed to be privacy-safe. Your profile information, date of birth, and calculated age stats are processed and maintained in your local browser session. No personal date of birth data is ever stored on our servers.',
  },
];

export default function FAQSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredFAQs = FAQs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-20 bg-slate-50/50 dark:bg-slate-950/30 transition-colors duration-300" id="faq-section">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
            <HelpIcon className="h-3.5 w-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl font-sans">
            Smart FAQ Section
          </h2>
          <p className="mt-3 text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Find answers to commonly asked questions about AgeWise\'s calculation models, security protocols, and device compatibility.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-lg mx-auto" id="faq-search-wrapper">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs (e.g., calculations, Google security)..."
            className="w-full rounded-2xl border border-slate-200 bg-white/70 py-3.5 pl-11 pr-4 text-sm text-slate-900 shadow-sm outline-none backdrop-blur-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-900/40 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-900"
            id="faq-search-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:opacity-85"
            >
              Clear
            </button>
          )}
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4 max-w-3xl mx-auto" id="faq-accordion-container">
          <AnimatePresence initial={false}>
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq) => {
                const isExpanded = expandedId === faq.id;
                return (
                  <motion.div
                    key={faq.id}
                    layout
                    className={`rounded-2xl border transition-all duration-300 backdrop-blur-sm ${
                      isExpanded
                        ? 'border-indigo-500 bg-indigo-50/20 dark:border-indigo-500/40 dark:bg-indigo-950/10'
                        : 'border-slate-200/80 bg-white/60 hover:bg-white/80 dark:border-white/5 dark:bg-slate-900/30 dark:hover:bg-slate-900/40'
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(faq.id)}
                      className="flex w-full items-center justify-between p-5 text-left outline-none"
                      aria-expanded={isExpanded}
                    >
                      <div className="flex items-center gap-3 pr-4">
                        <HelpCircle className={`h-5 w-5 flex-shrink-0 transition-colors duration-300 ${isExpanded ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
                        <span className="font-semibold text-slate-800 dark:text-slate-200 sm:text-base text-sm">
                          {faq.question}
                        </span>
                      </div>
                      <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 transition-transform duration-300 ${isExpanded ? 'rotate-180 bg-indigo-100 text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'}`}>
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-0 text-sm leading-relaxed text-slate-600 dark:text-slate-400 border-t border-dashed border-slate-200/50 dark:border-white/5 mt-1">
                            <p className="pt-4">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 rounded-2xl border border-dashed border-slate-200 dark:border-white/5"
              >
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  No questions match your search parameters. Try searching for "secure" or "calculated".
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
