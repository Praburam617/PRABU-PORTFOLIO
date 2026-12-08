import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolio';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#1451F5] uppercase">
            {ABOUT_CONTENT.label}
          </p>
          <h2 className="font-serif-editorial mt-3 text-3xl font-bold tracking-[-0.02em] text-[#071536] sm:text-4xl lg:text-[44px]">
            {ABOUT_CONTENT.heading}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="space-y-5 lg:col-span-7"
          >
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15.5px] leading-[1.75] text-[#45536E] sm:text-[16.5px]"
              >
                {paragraph}
              </p>
            ))}

            {/* Preferred Roles */}
            <div className="pt-2">
              <p className="font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#53617A] uppercase">
                Target Roles · {PERSONAL_INFO.careerStatus}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PERSONAL_INFO.preferredRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-[#D7E1F2] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#0B1535] shadow-2xs"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Refined Education & Academic Glass Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-[26px] p-6 sm:p-8">
              {/* Subtle abstract glass glow */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#A3C5F5]/30 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1451F5] text-white shadow-[0_8px_20px_-6px_rgba(20,81,245,0.45)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[#D7E1F2] bg-white/80 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#1451F5]">
                    EDUCATION
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#071536]">
                  {PERSONAL_INFO.education.institution}
                </h3>
                <p className="mt-1.5 text-[15px] font-medium text-[#1E2B4D]">
                  {PERSONAL_INFO.education.degree}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#D7E1F2]/80 pt-5 text-sm text-[#53617A]">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                    <span>{PERSONAL_INFO.education.duration}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                    <span>{PERSONAL_INFO.education.location}, Tamil Nadu</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                    <span className="font-semibold text-[#0B1535]">
                      CGPA: {PERSONAL_INFO.education.cgpa}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-[#D7E1F2]/90 bg-white/70 px-4 py-3 text-xs font-medium text-[#394764]">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                  <span>
                    Focused on Computer Vision, NLP, Local LLMs &amp; Secure System Design
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
