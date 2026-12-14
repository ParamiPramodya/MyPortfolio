import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Sun,
  Moon,
  Search,
  Menu,
  X,
  FileText,
  Sparkles,
} from 'lucide-react';

const navLinks = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  darkMode,
  setDarkMode,
  onOpenCommand,
  onOpenResume,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY < 260) {
        setActiveSection('top');
        return;
      }

      const offsets = navLinks
        .filter((l) => l.id !== 'top')
        .map((link) => {
          const el = document.getElementById(link.id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { id: link.id, top: rect.top };
        })
        .filter(Boolean);

      const current = offsets.reduce((acc, item) => {
        if (item.top <= 180) return item.id;
        return acc;
      }, 'top');

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 no-print ${
        scrolled
          ? 'bg-white/85 dark:bg-[#06060C]/80 backdrop-blur-xl border-b border-slate-200/70 dark:border-violet-500/15 shadow-lg shadow-black/5 dark:shadow-black/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle top scroll bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-gradient-to-r from-brand-500 via-violet-400 to-indigo-400 origin-left"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between h-16 sm:h-20">
          {/* Minimal Editorial Brand Title (like reference) */}
          <a
            href="#top"
            className="font-display font-bold text-lg sm:text-xl tracking-tight focus:outline-none group"
          >
            <span className="text-slate-900 dark:text-white">Parami&apos;s</span>
            <span className="text-brand-600 dark:text-brand-400 group-hover:text-brand-300 transition-colors">
              Portfolio
            </span>
          </a>

          {/* Right Links + Minimal Controls */}
          <div className="flex items-center gap-6 lg:gap-8">
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`relative text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-brand-600 dark:text-brand-400'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-brand-500 dark:bg-brand-400"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Utility icons */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={onOpenResume}
                title="View / Print CV"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-brand-700 dark:text-brand-300 bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/25 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>CV</span>
              </button>

              <button
                type="button"
                onClick={onOpenCommand}
                title="Quick Search (Ctrl + K)"
                className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-brand-500 dark:hover:text-brand-300 hover:bg-slate-200/60 dark:hover:bg-white/5 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle Dark Mode"
                className="p-2 rounded-full text-slate-700 dark:text-slate-200 hover:text-brand-500 dark:hover:text-brand-300 hover:bg-slate-200/60 dark:hover:bg-white/5 transition-colors"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle Menu"
                className="md:hidden p-2 rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-white/5"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mb-4 p-4 rounded-2xl bg-white/95 dark:bg-[#0D0D18]/95 backdrop-blur-xl border border-slate-200 dark:border-violet-500/20 shadow-2xl space-y-1.5"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-500/10 hover:text-brand-500"
              >
                <span>{link.label}</span>
                <Sparkles className="w-3.5 h-3.5 text-brand-400 opacity-60" />
              </a>
            ))}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-brand-500 text-white"
              >
                <FileText className="w-4 h-4" />
                View / Print CV
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}
