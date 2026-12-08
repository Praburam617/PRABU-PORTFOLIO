import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#1451F5] uppercase">
            {EXPERIENCE_DATA.label}
          </p>
          <h2 className="font-serif-editorial mt-3 text-3xl font-bold tracking-[-0.02em] text-[#071536] sm:text-4xl lg:text-[44px]">
            {EXPERIENCE_DATA.heading}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="mt-10"
        >
          <div className="glass-panel relative overflow-hidden rounded-[26px] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Metadata Column */}
              <div className="border-b border-[#D7E1F2]/80 pb-6 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D7E1F2] bg-white/85 px-3.5 py-1 text-xs font-semibold text-[#1451F5]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{EXPERIENCE_DATA.type}</span>
                </span>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#071536]">
                  {EXPERIENCE_DATA.company}
                </h3>
                <p className="mt-1 text-base font-semibold text-[#1451F5]">
                  {EXPERIENCE_DATA.role}
                </p>

                <div className="mt-5 space-y-2.5 text-sm text-[#53617A]">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                    <span>{EXPERIENCE_DATA.duration}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                    <span>{EXPERIENCE_DATA.location}</span>
                  </div>
                </div>
              </div>

              {/* Right Outcomes Column */}
              <div className="lg:col-span-8 lg:pl-2">
                <p className="text-[15.5px] leading-[1.75] text-[#45536E] sm:text-[16.5px]">
                  {EXPERIENCE_DATA.description}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono-tech text-xs font-semibold tracking-[0.12em] text-[#53617A] uppercase">
                    Key Learning Outcomes
                  </h4>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {EXPERIENCE_DATA.outcomes.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border border-[#D7E1F2]/80 bg-white/75 p-3.5 text-sm leading-relaxed text-[#1E2B4D]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1451F5]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
