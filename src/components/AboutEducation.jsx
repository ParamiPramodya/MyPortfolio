import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  FileText,
  GraduationCap,
  Languages,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  educationData,
  languagesData,
  membershipData,
  profileData,
} from '../data/portfolioData';

export default function AboutEducation({ onOpenResume }) {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 relative overflow-hidden bg-slate-50 dark:bg-[#06060C]"
    >
      {/* Subtle dotted matrix backdrop matching reference */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 dark:opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(rgba(139, 92, 246, 0.22) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered "About Me" Heading (Exact reference style) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            About{' '}
            <span className="text-brand-600 dark:text-[#8E76FF]">Me</span>
          </h2>
        </motion.div>

        {/* Main Two-Column Reference Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN: Title, Narrative Paragraphs & Pill Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-extrabold leading-snug text-center lg:text-center text-slate-900 dark:text-white">
              Aspiring Business Analyst &amp;{' '}
              <span className="text-brand-600 dark:text-[#8E76FF]">
                Data Enthusiast
              </span>
            </h3>

            <div className="space-y-4 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-[1.8]">
              <p>
                I&apos;m an Industrial Information Technology undergraduate at{' '}
                <span className="text-slate-900 dark:text-slate-200 font-medium">
                  Uva Wellassa University of Sri Lanka
                </span>{' '}
                with a strong Commerce background (G.C.E. A/L – 2 A Grades &amp;
                1 B Grade). I am pursuing my degree (Expected Graduation: 2027)
                while continuously developing my analytical, documentation, and
                problem-solving skills.
              </p>
              <p>
                I focus on bridging business objectives with modern information
                systems and data analytics—from UML &amp; Use Case modeling and
                Agile collaboration to Excel &amp; Power BI dashboards and
                SQL-backed systems that enable clear, data-driven
                decision-making.
              </p>
            </div>

            {/* Dual Pill CTA Buttons (matching bottom-left pills in reference) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#7C5CFF] to-[#987BFF] shadow-[0_0_24px_rgba(139,92,246,0.4)] hover:shadow-[0_0_34px_rgba(139,92,246,0.65)] hover:-translate-y-0.5 transition-all"
              >
                Get In Touch
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-brand-700 dark:text-violet-200 bg-white/80 dark:bg-white/[0.02] border border-brand-500/40 dark:border-violet-400/35 hover:bg-brand-500/10 hover:-translate-y-0.5 transition-all"
              >
                <FileText className="w-4 h-4 text-brand-500 dark:text-brand-400" />
                <span>View CV</span>
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Glowing Oval Portrait + Tilted Ellipses + "Who I Am" Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col items-center gap-8"
          >
            {/* Glowing Oval Portrait with Tilted Orbital Rings */}
            <div className="relative flex items-center justify-center py-4">
              {/* Soft Ambient Violet Halo */}
              <div className="absolute inset-0 m-auto w-72 h-72 rounded-full bg-brand-600/20 dark:bg-indigo-500/20 blur-3xl pointer-events-none" />

              {/* Tilted Outer Ellipse 1 */}
              <div className="absolute w-[290px] h-[340px] sm:w-[335px] sm:h-[385px] rounded-[50%] border border-indigo-400/25 dark:border-indigo-400/25 -rotate-[20deg] pointer-events-none" />

              {/* Tilted Outer Ellipse 2 */}
              <div className="absolute w-[285px] h-[345px] sm:w-[330px] sm:h-[390px] rounded-[50%] border border-brand-400/20 dark:border-violet-400/20 rotate-[14deg] pointer-events-none" />

              {/* Main Glowing Oval Portrait Frame */}
              <div className="relative z-10 w-[255px] h-[310px] sm:w-[295px] sm:h-[360px] rounded-[50%] p-[2.5px] bg-gradient-to-b from-indigo-400/75 via-brand-500/45 to-indigo-400/70 shadow-[0_0_45px_rgba(124,92,255,0.28)] overflow-hidden">
                <div className="w-full h-full rounded-[50%] overflow-hidden bg-gradient-to-b from-slate-100 to-white">
                  <img
                    src={profileData.photo}
                    alt={profileData.name}
                    className="w-full h-full object-cover object-top scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            {/* "Who I Am" Glass Card (Exact reference style) */}
            <div className="w-full max-w-lg rounded-2xl p-5 sm:p-6 bg-white/85 dark:bg-[#0E0E1A]/90 border border-slate-200 dark:border-violet-500/20 shadow-lg backdrop-blur-xl flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-600 dark:text-[#8E76FF] shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 text-center pr-4 sm:pr-8">
                <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Who I Am
                </h4>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  An analytical Industrial IT undergraduate passionate about
                  business process improvement and data-driven decision-making.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Supporting Academic & Credentials Strip (Education, IEEE, Languages) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-16 pt-12 border-t border-slate-200/80 dark:border-violet-500/15 grid lg:grid-cols-12 gap-6"
        >
          {/* Education Cards */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-brand-500/15 text-brand-600 dark:text-brand-300 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                Education
              </h3>
            </div>

            <div className="space-y-4">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-2xl bg-slate-50/90 dark:bg-white/[0.02] border border-slate-200/80 dark:border-violet-500/15"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {edu.degree}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-brand-500/15 text-brand-700 dark:text-brand-300">
                      {edu.badge}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-brand-700 dark:text-violet-300 font-medium">
                      {edu.institution}
                    </span>
                    <span className="font-mono">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IEEE + Languages Stack */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* IEEE Membership */}
            <div className="glass-card rounded-3xl p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-brand-500/15 text-brand-600 dark:text-brand-300 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold">
                    Professional Membership
                  </span>
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1">
                  {membershipData.organization}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Active {membershipData.role}
                </p>
              </div>
            </div>

            {/* Languages */}
            <div className="glass-card rounded-3xl p-5 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3.5">
                <Languages className="w-4 h-4 text-brand-500 dark:text-brand-400" />
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  Languages
                </h4>
              </div>
              <div className="space-y-3">
                {languagesData.map((lang) => (
                  <div key={lang.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {lang.name}
                      </span>
                      <span className="font-mono text-[11px] text-brand-600 dark:text-brand-300">
                        {lang.level}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#7C5CFF] to-indigo-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
