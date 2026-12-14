import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart2,
  Briefcase,
  Code2,
  Layers,
  Users,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  'business-analysis': Briefcase,
  'data-analytics': BarChart2,
  technical: Code2,
  tools: Wrench,
  'soft-skills': Users,
};

export default function SkillsSection() {
  const [selected, setSelected] = useState('all');

  const visibleCategories =
    selected === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selected);

  return (
    <section
      id="skills"
      className="py-24 sm:py-28 relative bg-slate-50 dark:bg-[#06060C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Heading matching Hero & About Me */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-xl mx-auto mb-10"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            My <span className="text-brand-600 dark:text-[#8E76FF]">Skills</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Core capabilities across Business Analysis, Data Analytics, and Information Systems.
          </p>
        </motion.div>

        {/* Minimal Pill Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            type="button"
            onClick={() => setSelected('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
              selected === 'all'
                ? 'bg-gradient-to-r from-[#7C5CFF] to-[#987BFF] text-white border-transparent shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                : 'bg-white/80 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-violet-500/20 hover:border-brand-400/50'
            }`}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelected(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                selected === cat.id
                  ? 'bg-gradient-to-r from-[#7C5CFF] to-[#987BFF] text-white border-transparent shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                  : 'bg-white/80 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-violet-500/20 hover:border-brand-400/50'
              }`}
            >
              {cat.shortTitle}
            </button>
          ))}
        </div>

        {/* Clean Minimal Cards Grid */}
        <motion.div
          layout
          className={`grid gap-5 ${
            selected === 'all'
              ? 'md:grid-cols-2 lg:grid-cols-3'
              : 'max-w-2xl mx-auto'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => {
              const Icon = iconMap[cat.id] || Layers;
              return (
                <motion.div
                  layout
                  key={cat.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col gap-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/25 text-brand-600 dark:text-[#8E76FF] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                        {cat.title}
                      </h3>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {cat.skills.length} skills
                      </p>
                    </div>
                  </div>

                  {/* Clean Pill Chips */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill.name}
                        title={skill.detail}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100/90 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-violet-500/15 hover:border-brand-400/50 hover:text-brand-600 dark:hover:text-violet-200 transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
