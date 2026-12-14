import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function ContactSection({ onOpenResume }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = (val, key) => {
    navigator.clipboard?.writeText(val);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry — from ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="pt-24 pb-12 sm:pt-28 relative bg-slate-50 dark:bg-[#06060C]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Heading matching Hero & About Me */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Get In{' '}
            <span className="text-brand-600 dark:text-[#8E76FF]">Touch</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Open to Business Analyst internship opportunities and collaborations. Feel free to reach out.
          </p>
        </motion.div>

        {/* Clean 2-Column Contact Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Minimal Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/20 text-brand-600 dark:text-[#8E76FF] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Email
                  </div>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white hover:text-brand-400 truncate block"
                  >
                    {profileData.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profileData.email, 'email')}
                className="p-2 rounded-lg text-slate-400 hover:text-brand-400 transition-colors"
                title="Copy email"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/20 text-brand-600 dark:text-[#8E76FF] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Phone
                  </div>
                  <a
                    href={`tel:${profileData.phoneHref}`}
                    className="text-xs sm:text-sm font-mono font-medium text-slate-900 dark:text-white hover:text-brand-400"
                  >
                    {profileData.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profileData.phone, 'phone')}
                className="p-2 rounded-lg text-slate-400 hover:text-brand-400 transition-colors"
                title="Copy phone"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/20 text-brand-600 dark:text-[#8E76FF] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Location
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white">
                  {profileData.location}
                </div>
              </div>
            </div>

            {/* Social Icons + CV Pill */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-brand-400 hover:border-brand-400/50 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-brand-400 hover:border-brand-400/50 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full text-xs font-semibold text-brand-700 dark:text-violet-200 bg-brand-500/10 border border-brand-500/25 hover:bg-brand-500/20 transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View CV</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Clean Minimal Message Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-7 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-[#070710] border border-slate-200 dark:border-violet-500/20 text-slate-900 dark:text-white focus:outline-none focus:border-brand-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-[#070710] border border-slate-200 dark:border-violet-500/20 text-slate-900 dark:text-white focus:outline-none focus:border-brand-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                placeholder="Write your message..."
                className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-[#070710] border border-slate-200 dark:border-violet-500/20 text-slate-900 dark:text-white focus:outline-none focus:border-brand-400 transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#7C5CFF] to-[#987BFF] shadow-[0_0_24px_rgba(139,92,246,0.4)] hover:shadow-[0_0_34px_rgba(139,92,246,0.65)] hover:-translate-y-0.5 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 dark:text-violet-300">
                  <Check className="w-4 h-4" />
                  Email client opened!
                </span>
              )}
            </div>
          </motion.form>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-16 pt-6 border-t border-slate-200/70 dark:border-violet-500/15 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 no-print">
          <span>
            &copy; {new Date().getFullYear()} {profileData.name} • Business Analyst Intern
          </span>
          <a
            href="#top"
            aria-label="Back to top"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-brand-400 hover:border-brand-400/50 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </footer>
      </div>
    </section>
  );
}
