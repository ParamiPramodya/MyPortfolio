import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Pill,
  ScanFace,
  X,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const projectIcons = {
  scms: ScanFace,
  lms: BookOpen,
  dashboard: BarChart3,
  medicare: Pill,
};

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = ['All', 'AI & Full-Stack', 'Information Systems', 'Data Analytics'];

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-24 sm:py-28 relative bg-slate-50 dark:bg-[#06060C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-xl mx-auto mb-10"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Featured{' '}
            <span className="text-brand-600 dark:text-[#8E76FF]">Projects</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Selected academic systems and data analytics projects. Click any card for full details.
          </p>
        </motion.div>

        {/* Minimal Pill Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                filter === cat
                  ? 'bg-gradient-to-r from-[#7C5CFF] to-[#987BFF] text-white border-transparent shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                  : 'bg-white/80 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-violet-500/20 hover:border-brand-400/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean 2-Column Project Cards */}
        <motion.div layout className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const Icon = projectIcons[project.visualType] || BarChart3;
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setActiveProject(project)}
                  className="group cursor-pointer glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    {/* Top Icon & Category */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-brand-500/15 border border-brand-500/25 text-brand-600 dark:text-[#8E76FF] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-brand-500/10 text-brand-700 dark:text-violet-300 border border-brand-500/20">
                        {project.category}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-[#8E76FF] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                        {project.type}
                      </p>
                    </div>

                    {/* Concise Description */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech Stack & Action */}
                  <div className="space-y-4 pt-4 border-t border-slate-200/70 dark:border-violet-500/15">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-violet-500/15"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-[#8E76FF]">
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Simplified Cosmic Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0D0D1A] border border-slate-200 dark:border-violet-500/25 shadow-2xl overflow-hidden my-8"
            >
              <div className="p-6 border-b border-slate-200 dark:border-violet-500/15 flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-brand-500/15 text-brand-700 dark:text-violet-300 mb-2">
                    {activeProject.category} • {activeProject.type}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {activeProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {activeProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-full bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-300 hover:text-brand-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5 max-h-[72vh] overflow-y-auto">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-[#8E76FF] font-semibold mb-2">
                    Key Contributions
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.highlights.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-500 dark:text-[#8E76FF] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-violet-500/15">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-brand-600 dark:text-[#8E76FF] font-semibold mb-1.5">
                      Challenge
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeProject.baPerspective.challenge}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-violet-500/15">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-brand-600 dark:text-[#8E76FF] font-semibold mb-1.5">
                      Outcome
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeProject.baPerspective.outcome}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Modules Delivered
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.baPerspective.modules.map((mod) => (
                      <span
                        key={mod}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-brand-500/10 text-brand-700 dark:text-violet-200 border border-brand-500/20"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-violet-500/15"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
