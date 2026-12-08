import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolio';

const iconMap: Record<SkillCategory['iconName'], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  brain: BrainCircuit,
  layers: Layers,
  wrench: Wrench,
  shield: ShieldCheck,
};

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#1451F5] uppercase">
            03 / TECHNICAL EXPERTISE
          </p>
          <h2 className="font-serif-editorial mt-3 text-3xl font-bold tracking-[-0.02em] text-[#071536] sm:text-4xl lg:text-[44px]">
            Tools. Technologies. Intelligence.
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = iconMap[category.iconName];
            const isWide = category.id === 'ai-ml';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
                className={`glass-card-subtle rounded-[24px] p-6 transition-all duration-200 hover:border-[#A3C5F5] ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1451F5]/10 text-[#1451F5]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[#071536]">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-xl border border-[#D7E1F2] bg-white/90 px-3.5 py-2 text-[13.5px] font-medium text-[#1E2B4D] shadow-2xs transition-colors hover:border-[#A3C5F5] hover:text-[#1451F5]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
