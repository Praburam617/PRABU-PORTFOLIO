import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Building2, Calendar, Images, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA, AchievementItem } from '../data/portfolio';
import { AchievementDetailModal } from './AchievementDetailModal';

export const AchievementsSection: React.FC = () => {
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleCloseModal = () => {
    const closedId = selectedAchievement?.id;
    setSelectedAchievement(null);
    if (closedId) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[closedId]?.focus();
      });
    }
  };

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#1451F5] uppercase">
            05 / ACHIEVEMENTS
          </p>
          <h2 className="font-serif-editorial mt-3 text-3xl font-bold tracking-[-0.02em] text-[#071536] sm:text-4xl lg:text-[44px]">
            Recognition &amp; Milestones.
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#53617A] sm:text-[16.5px]">
            A collection of achievements reflecting technical expertise, creative thinking, teamwork,
            and practical problem-solving.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS_DATA.map((item, index) => {
            const isFirstPrize = item.awardRank === 'first';
            const primaryImage = item.images[0];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                className="h-full"
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => setSelectedAchievement(item)}
                  className="glass-card-subtle group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[24px] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:shadow-[0_18px_40px_-12px_rgba(20,81,245,0.16)]"
                >
                  {/* Primary Event Photograph */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#D7E1F2]/80 bg-[#EEF3FC]">
                    <img
                      src={primaryImage.src}
                      alt={`${item.title} — ${primaryImage.caption}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071536]/35 via-transparent to-transparent" />

                    {/* Top Left Prize Badge */}
                    <span
                      className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase shadow-sm backdrop-blur-md ${
                        isFirstPrize
                          ? 'border border-[#E5C158] bg-[#FFF8E1]/95 text-[#8A6100]'
                          : 'border border-[#CBD5E1] bg-[#F8FAFC]/95 text-[#334155]'
                      }`}
                    >
                      {isFirstPrize ? (
                        <Trophy className="h-3.5 w-3.5 text-[#B7791F]" aria-hidden="true" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
                      )}
                      <span>{item.award}</span>
                    </span>

                    {/* Top Right Photo Count Pill */}
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#071536]/70 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-white backdrop-blur-md">
                      <Images className="h-3 w-3" aria-hidden="true" />
                      <span>{item.images.length} Photos</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] font-semibold tracking-[0.12em] text-[#1451F5] uppercase">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E1F2] bg-white/90 px-2.5 py-0.5 font-mono-tech text-[11.5px] font-semibold text-[#0B1535]">
                          <Calendar className="h-3 w-3 text-[#1451F5]" aria-hidden="true" />
                          <span>{item.date}</span>
                        </span>
                      </div>

                      <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[#071536] transition-colors group-hover:text-[#1451F5]">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-[15px] font-semibold text-[#1451F5]">
                        {item.event}
                        {item.eventType ? ` · ${item.eventType}` : ''}
                      </p>

                      {item.recognition && (
                        <p className="mt-1 text-xs font-semibold tracking-wide text-[#8A6100] uppercase">
                          {item.recognition}
                        </p>
                      )}

                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#53617A]">
                        <Building2 className="h-3.5 w-3.5 shrink-0 text-[#1451F5]" aria-hidden="true" />
                        <span>
                          {item.organization}
                          {item.organizedBy ? ` · ${item.organizedBy}` : ''}
                        </span>
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#45536E]">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer Action */}
                    <div className="mt-6 flex items-center justify-between border-t border-[#D7E1F2]/80 pt-4">
                      <span className="text-sm font-semibold text-[#071536] transition-colors group-hover:text-[#1451F5]">
                        View Achievement
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D7E1F2] bg-white text-[#071536] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#1451F5] group-hover:bg-[#1451F5] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AchievementDetailModal
        achievement={selectedAchievement}
        onClose={handleCloseModal}
      />
    </section>
  );
};
