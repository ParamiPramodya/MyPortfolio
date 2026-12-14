import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, BookMarked, Trophy } from 'lucide-react';
import {
  certificationsData,
  extracurricularData,
  trainingData,
} from '../data/portfolioData';

export default function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="py-24 sm:py-28 relative bg-slate-50 dark:bg-[#06060C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-xl mx-auto"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Certifications &amp;{' '}
            <span className="text-brand-600 dark:text-[#8E76FF]">Growth</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Certifications, industry workshops, and professional training supporting my BA journey.
          </p>
        </motion.div>

        {/* Clean Compact Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.04 }}
              className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-xl bg-brand-500/15 border border-brand-500/20 text-brand-600 dark:text-[#8E76FF] flex items-center justify-center shrink-0 mt-0.5">
                <BadgeCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {cert.issuer} <span className="text-brand-500/60">•</span>{' '}
                  <span className="font-mono text-brand-600 dark:text-violet-300">
                    {cert.year}
                  </span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean Two-Column Workshops & Training Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Extracurricular Activities & Workshops */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-card rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-brand-500/15 border border-brand-500/20 text-brand-600 dark:text-[#8E76FF] flex items-center justify-center">
                <Trophy className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                Workshops &amp; Activities
              </h3>
            </div>

            <div className="space-y-4">
              {extracurricularData.map((item) => (
                <div
                  key={item.id}
                  className="pl-4 border-l-2 border-brand-500/35 space-y-0.5"
                >
                  <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.role} — {item.organizer}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Professional Training */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-brand-500/15 border border-brand-500/20 text-brand-600 dark:text-[#8E76FF] flex items-center justify-center">
                <BookMarked className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                Professional Training
              </h3>
            </div>

            <div className="space-y-4">
              {trainingData.map((tr) => (
                <div
                  key={tr.id}
                  className="pl-4 border-l-2 border-brand-500/35 space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                      {tr.title}
                    </h4>
                    <span className="font-mono text-[11px] text-brand-600 dark:text-violet-300 shrink-0">
                      {tr.year}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {tr.institution}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
