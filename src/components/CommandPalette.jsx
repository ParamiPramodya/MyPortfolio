import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  FileText,
  FolderKanban,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  certificationsData,
  projectsData,
  skillCategories,
} from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  darkMode,
  setDarkMode,
  onOpenResume,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const items = useMemo(() => {
    const sections = [
      { id: 'sec-about', label: 'About & Education', group: 'Sections', href: '#about', icon: Sparkles },
      { id: 'sec-skills', label: 'Skills & Competencies', group: 'Sections', href: '#skills', icon: Sparkles },
      { id: 'sec-projects', label: 'Featured Projects', group: 'Sections', href: '#projects', icon: FolderKanban },
      { id: 'sec-credentials', label: 'Certifications & Workshops', group: 'Sections', href: '#credentials', icon: Award },
      { id: 'sec-contact', label: 'Contact Parami', group: 'Sections', href: '#contact', icon: Sparkles },
    ];

    const actions = [
      {
        id: 'act-resume',
        label: 'Open Interactive CV / Print PDF',
        group: 'Quick Actions',
        action: () => {
          onClose();
          onOpenResume();
        },
        icon: FileText,
      },
      {
        id: 'act-theme',
        label: darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Quick Actions',
        action: () => {
          setDarkMode(!darkMode);
          onClose();
        },
        icon: darkMode ? Sun : Moon,
      },
    ];

    const projects = projectsData.map((p) => ({
      id: `proj-${p.id}`,
      label: `${p.title} (${p.category})`,
      group: 'Projects',
      href: '#projects',
      icon: FolderKanban,
    }));

    const certs = certificationsData.map((c) => ({
      id: c.id,
      label: `${c.title} — ${c.issuer}`,
      group: 'Certifications',
      href: '#credentials',
      icon: Award,
    }));

    const skills = skillCategories.flatMap((cat) =>
      cat.skills.map((s) => ({
        id: `sk-${cat.id}-${s.name}`,
        label: `${s.name} (${cat.shortTitle})`,
        group: 'Skills',
        href: '#skills',
        icon: Sparkles,
      }))
    );

    const all = [...actions, ...sections, ...projects, ...certs, ...skills];
    if (!query.trim()) return [...actions, ...sections, ...projects];

    const q = query.toLowerCase();
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query, darkMode, onClose, onOpenResume, setDarkMode]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4 no-print"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-brand-500 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills (SQL, Power BI, UML), certifications..."
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {items.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-500">
                  No matches found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                items.slice(0, 14).map((item) => {
                  const Icon = item.icon;
                  if (item.action) {
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.action}
                        className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm text-slate-700 dark:text-slate-200 hover:bg-brand-500/10 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <Icon className="w-4 h-4 text-brand-500 shrink-0" />
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 shrink-0">
                          {item.group}
                        </span>
                      </button>
                    );
                  }
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-700 dark:text-slate-200 hover:bg-brand-500/10 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon className="w-4 h-4 text-brand-500 shrink-0" />
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 shrink-0">
                        {item.group}
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </a>
                  );
                })
              )}
            </div>

            <div className="px-5 py-2.5 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Quick Portfolio Navigation</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
