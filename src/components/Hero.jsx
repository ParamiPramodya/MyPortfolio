import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

// Deterministic cosmic starfield coordinates so SSR/re-renders never flicker
function Starfield() {
  const stars = useMemo(() => {
    const items = [];
    for (let i = 0; i < 85; i++) {
      const x = ((i * 37 + 13) % 97) + (i % 3) * 0.8;
      const y = ((i * 53 + 7) % 96) + (i % 4) * 0.6;
      const size = i % 9 === 0 ? 2.5 : i % 4 === 0 ? 1.8 : 1.2;
      const delay = (i % 10) * 0.45;
      const duration = 3.2 + (i % 5) * 0.7;
      const isViolet = i % 5 === 0;
      items.push({ id: i, x, y, size, delay, duration, isViolet });
    }
    return items;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {stars.map((s) => (
        <span
          key={s.id}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
          className={`absolute rounded-full animate-twinkle ${
            s.isViolet
              ? 'bg-brand-400/80 dark:bg-violet-300/80'
              : 'bg-brand-500/40 dark:bg-white/75'
          }`}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const socialLinks = [
    {
      label: 'GitHub',
      href: profileData.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: profileData.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${profileData.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      href: `tel:${profileData.phoneHref}`,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10 overflow-hidden bg-gradient-to-b from-slate-50 via-violet-50/40 to-slate-50 dark:from-[#06060C] dark:via-[#080713] dark:to-[#06060C]"
    >
      {/* Starfield + Subtle Cosmic Ambient Glows */}
      <Starfield />
      <div className="absolute top-1/2 right-[8%] -translate-y-1/2 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full bg-brand-600/20 dark:bg-brand-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute top-[22%] left-[5%] w-72 h-72 rounded-full bg-indigo-500/10 dark:bg-brand-500/10 blur-[110px] pointer-events-none" />

      {/* Main Centered Hero Split */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 lg:py-12">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* LEFT COLUMN: Editorial Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-500/10 dark:bg-[#131126]/90 border border-brand-500/30 dark:border-brand-400/25 shadow-sm backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-400 shadow-[0_0_10px_#a78bfa]" />
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-brand-700 dark:text-violet-200/90 tracking-wide">
                  Open to Business Analyst Internships &amp; Collaborations
                </span>
              </div>

              {/* Bold Display Name Headline (Exact reference hierarchy) */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
                Hi, I&apos;m{' '}
                <span className="text-brand-600 dark:text-[#8E76FF]">Parami</span>{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-brand-600 to-brand-400 dark:from-white dark:via-violet-200 dark:to-[#8E76FF]">
                  Pramodya
                </span>
              </h1>

              {/* Role Tagline */}
              <p className="text-base sm:text-xl font-medium text-slate-700 dark:text-slate-200 tracking-tight">
                Business Analyst Intern{' '}
                <span className="text-brand-500/70 mx-1">|</span> Data Analytics{' '}
                <span className="text-brand-500/70 mx-1">|</span> Industrial IT
              </p>

              {/* Short Bio */}
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Industrial Information Technology undergraduate with a Commerce
                background—focused on business process improvement, information
                systems, and data-driven decision-making.
              </p>

              {/* Dual Pill CTA Buttons (matching reference) */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#7C5CFF] to-[#987BFF] shadow-[0_0_28px_rgba(139,92,246,0.45)] hover:shadow-[0_0_38px_rgba(139,92,246,0.72)] hover:-translate-y-0.5 transition-all"
                >
                  <span>View My Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-slate-800 dark:text-white bg-white/80 dark:bg-white/[0.02] border border-slate-300 dark:border-violet-400/25 hover:border-brand-500/60 dark:hover:bg-violet-500/10 hover:-translate-y-0.5 transition-all"
                >
                  <span>Get In Touch</span>
                </a>
              </div>

              {/* Circular Social Icon Row */}
              <div className="flex items-center justify-center lg:justify-start gap-3 pt-3">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-300 hover:border-brand-500/50 dark:hover:border-brand-400/50 hover:bg-brand-500/10 hover:-translate-y-0.5 transition-all"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Cosmic Orbital Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
              className="lg:col-span-5 flex justify-center items-center"
            >
              <div className="relative w-[310px] h-[360px] sm:w-[390px] sm:h-[440px] flex items-end justify-center">
                {/* Inner Radial Purple Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-brand-700/35 via-brand-500/25 to-indigo-400/20 blur-2xl pointer-events-none" />

                {/* Concentric Orbital Ring 1 (Outer) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[46%] w-[290px] h-[290px] sm:w-[365px] sm:h-[365px] rounded-full border border-brand-500/20 dark:border-violet-400/20 pointer-events-none animate-spin-slow">
                  {/* Orbiting Violet Glowing Dot */}
                  <span className="absolute top-[18%] -right-1 w-2.5 h-2.5 rounded-full bg-brand-400 shadow-[0_0_14px_3px_rgba(167,139,250,0.9)]" />
                  {/* Orbiting Soft White Dot */}
                  <span className="absolute bottom-[16%] left-[4%] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_2px_rgba(255,255,255,0.85)]" />
                </div>

                {/* Concentric Orbital Ring 2 (Inner Soft Circle) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[46%] w-[225px] h-[225px] sm:w-[285px] sm:h-[285px] rounded-full border border-brand-400/25 dark:border-violet-400/25 bg-brand-500/[0.06] dark:bg-violet-500/[0.08] shadow-[inset_0_0_60px_rgba(139,92,246,0.18)] pointer-events-none animate-spin-reverse-slow">
                  <span className="absolute top-[6%] left-[22%] w-1.5 h-1.5 rounded-full bg-violet-300/80 shadow-[0_0_8px_rgba(196,181,253,0.9)]" />
                </div>

                {/* Floating Sparkle Badge (Top Right like reference) */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-6 right-1 sm:top-8 sm:right-2 z-20 w-11 h-11 rounded-full flex items-center justify-center bg-white/90 dark:bg-[#131126]/90 border border-brand-500/30 dark:border-violet-400/30 shadow-[0_0_24px_rgba(139,92,246,0.28)] backdrop-blur-md"
                >
                  <Sparkles className="w-4 h-4 text-brand-500 dark:text-violet-300" />
                </motion.div>

                {/* Seamless Transparent Portrait Cutout */}
                <div className="relative z-10 w-[280px] sm:w-[350px] h-[340px] sm:h-[415px] flex items-end justify-center pointer-events-none select-none">
                  <img
                    src={profileData.cutoutPhoto}
                    alt={profileData.name}
                    className="w-full h-full object-contain object-bottom portrait-fade-bottom drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
                  />
                </div>

                {/* Floating Bottom Glass Role Pill (Exact reference style) */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  className="absolute -bottom-1 sm:bottom-1 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-[#121124]/90 border border-slate-200 dark:border-violet-400/25 shadow-[0_10px_35px_rgba(0,0,0,0.45)] backdrop-blur-xl whitespace-nowrap"
                >
                  <div className="w-8 h-8 rounded-xl bg-brand-500/20 border border-brand-400/30 flex items-center justify-center text-brand-600 dark:text-violet-300 shrink-0">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div className="text-left leading-tight">
                    <div className="font-display font-bold text-xs sm:text-[13px] text-slate-900 dark:text-white">
                      {profileData.role}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      Excel • SQL • Power BI • UML
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Center Scroll Cue (Exact reference touch) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        className="relative z-10 flex justify-center pt-4"
      >
        <a
          href="#about"
          className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="text-brand-500 dark:text-brand-400"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
