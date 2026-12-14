import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X, Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import {
  certificationsData,
  educationData,
  extracurricularData,
  languagesData,
  membershipData,
  profileData,
  projectsData,
  referencesData,
  skillCategories,
  trainingData,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-white text-slate-900 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
          >
            {/* Action Header */}
            <div className="no-print flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base">
                  Executive CV Preview — {profileData.name}
                </h3>
                <p className="text-[11px] text-slate-400">
                  ATS-friendly structured view • Click Print / Save PDF to export
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-brand-400 text-slate-950 hover:bg-brand-300 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV Preview"
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable CV Document */}
            <div className="overflow-y-auto p-6 sm:p-10 space-y-6 text-sm leading-relaxed">
              {/* Header */}
              <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                  src={profileData.photo}
                  alt={profileData.name}
                  className="w-20 h-20 rounded-2xl object-cover object-top border-2 border-brand-500/40 shadow-sm shrink-0 bg-white"
                />
                <div className="flex-1">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-slate-950">
                    {profileData.name}
                  </h1>
                  <p className="text-brand-700 font-semibold text-base mt-0.5">
                    {profileData.role}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-brand-600" />
                      {profileData.email}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-brand-600" />
                      {profileData.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-600" />
                      {profileData.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Linkedin className="w-3.5 h-3.5 text-brand-600" />
                      {profileData.linkedinDisplay}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Github className="w-3.5 h-3.5 text-brand-600" />
                      {profileData.githubDisplay}
                    </span>
                  </div>
                </div>
              </div>

              {/* Profile */}
              <div>
                <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-1.5">
                  Profile
                </h2>
                <p className="text-xs sm:text-sm text-slate-700">{profileData.summary}</p>
              </div>

              {/* Education */}
              <div>
                <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-2">
                  Education
                </h2>
                <div className="space-y-2.5">
                  {educationData.map((edu) => (
                    <div key={edu.id} className="flex flex-wrap justify-between gap-1">
                      <div>
                        <div className="font-bold text-slate-900">{edu.degree}</div>
                        <div className="text-xs text-slate-600">{edu.institution}</div>
                      </div>
                      <div className="text-right text-xs">
                        <div className="font-semibold text-slate-800">{edu.period}</div>
                        <div className="text-slate-500">{edu.badge}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-2">
                  Skills
                </h2>
                <div className="space-y-1.5 text-xs">
                  {skillCategories.map((cat) => (
                    <div key={cat.id}>
                      <span className="font-bold text-slate-900">{cat.title}: </span>
                      <span className="text-slate-700">
                        {cat.skills.map((s) => s.name).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-2">
                  Projects
                </h2>
                <div className="space-y-3.5">
                  {projectsData.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap justify-between gap-1">
                        <span className="font-bold text-slate-900">{proj.title}</span>
                        <span className="text-xs text-slate-500">{proj.type}</span>
                      </div>
                      <div className="text-[11px] font-mono text-brand-700 mb-1">
                        Technologies: {proj.technologies.join(', ')}
                      </div>
                      <ul className="list-disc pl-5 text-xs text-slate-700 space-y-0.5">
                        {proj.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Training & Certifications */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-2">
                    Certifications (2026)
                  </h2>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {certificationsData.map((cert) => (
                      <li key={cert.id}>
                        <span className="font-semibold text-slate-900">{cert.title}</span> —{' '}
                        {cert.issuer} ({cert.year})
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div>
                    <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-2">
                      Professional Training
                    </h2>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {trainingData.map((tr) => (
                        <li key={tr.id}>
                          <span className="font-semibold text-slate-900">{tr.title}</span> ({tr.year}) —{' '}
                          {tr.institution}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-1.5">
                      Membership &amp; Languages
                    </h2>
                    <p className="text-xs text-slate-700">
                      <strong>{membershipData.organization}</strong> — {membershipData.role}
                    </p>
                    <p className="text-xs text-slate-700 mt-1">
                      {languagesData.map((l) => `${l.name}: ${l.level}`).join(' | ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Extracurriculars */}
              <div>
                <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-2">
                  Extracurricular Activities &amp; Workshops
                </h2>
                <ul className="space-y-1 text-xs text-slate-700">
                  {extracurricularData.map((ext) => (
                    <li key={ext.id}>
                      <span className="font-semibold text-slate-900">{ext.title}</span> —{' '}
                      {ext.role}, {ext.organizer}
                    </li>
                  ))}
                </ul>
              </div>

              {/* References */}
              <div>
                <h2 className="font-display font-bold text-xs uppercase tracking-widest text-brand-700 mb-2">
                  References
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  {referencesData.map((ref) => (
                    <div key={ref.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="font-bold text-slate-900">{ref.name}</div>
                      <div className="text-slate-600">{ref.title}</div>
                      <div className="text-slate-600">{ref.institution}</div>
                      <div className="text-brand-700 mt-1">
                        {ref.email} | {ref.phone}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
