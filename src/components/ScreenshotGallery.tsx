import React, { useMemo, useState } from 'react';
import { Maximize2, Monitor, Smartphone } from 'lucide-react';
import { ProjectScreenshot } from '../data/projects';
import { ProjectLightbox } from './ProjectLightbox';

interface ScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
  projectName: string;
}

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({
  screenshots,
  projectName,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const grouped = useMemo(() => {
    const map = new Map<string, { item: ProjectScreenshot; globalIndex: number }[]>();
    screenshots.forEach((item, globalIndex) => {
      const existing = map.get(item.group) || [];
      existing.push({ item, globalIndex });
      map.set(item.group, existing);
    });
    return Array.from(map.entries());
  }, [screenshots]);

  return (
    <div>
      <div className="space-y-12">
        {grouped.map(([groupName, entries]) => (
          <div key={groupName}>
            <div className="mb-5 flex items-center justify-between border-b border-[#D7E1F2] pb-3">
              <h3 className="text-lg font-bold tracking-tight text-[#071536] sm:text-xl">
                {groupName}
              </h3>
              <span className="font-mono-tech text-xs font-medium text-[#53617A]">
                {entries.length} {entries.length === 1 ? 'view' : 'views'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {entries.map(({ item, globalIndex }) => {
                const isMobile = item.device === 'mobile';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(globalIndex)}
                    className="glass-card-subtle group flex cursor-pointer flex-col overflow-hidden rounded-[22px] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:shadow-[0_16px_38px_-12px_rgba(20,81,245,0.16)]"
                  >
                    {/* Frame Header */}
                    <div className="flex items-center justify-between border-b border-[#D7E1F2]/70 bg-white/60 px-4 py-2.5">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#53617A]">
                        {isMobile ? (
                          <Smartphone className="h-3.5 w-3.5 text-[#1451F5]" aria-hidden="true" />
                        ) : (
                          <Monitor className="h-3.5 w-3.5 text-[#1451F5]" aria-hidden="true" />
                        )}
                        <span>{isMobile ? 'Mobile Interface' : 'Desktop Interface'}</span>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-md bg-[#1451F5]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1451F5] transition-colors group-hover:bg-[#1451F5] group-hover:text-white">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Inspect</span>
                      </span>
                    </div>

                    {/* Image Container — Preserves original proportions without cropping UI */}
                    <div
                      className={`relative flex w-full items-center justify-center bg-[#EEF3FC]/75 p-3 sm:p-4 ${
                        isMobile ? 'min-h-[290px]' : 'min-h-[240px]'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={`${projectName} — ${item.title}: ${item.description}`}
                        loading="lazy"
                        className={`rounded-xl border border-[#D7E1F2]/80 bg-white object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.015] ${
                          isMobile ? 'max-h-[340px] w-auto' : 'max-h-[300px] w-full'
                        }`}
                      />
                    </div>

                    {/* Caption */}
                    <div className="flex-1 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-base font-bold text-[#071536] transition-colors group-hover:text-[#1451F5]">
                          {item.title}
                        </h4>
                        {item.featured && (
                          <span className="rounded-full bg-[#1451F5]/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#1451F5] uppercase">
                            Key View
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#53617A]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <ProjectLightbox
        screenshots={screenshots}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};
