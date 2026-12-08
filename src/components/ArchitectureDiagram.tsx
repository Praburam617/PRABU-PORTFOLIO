import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface ArchitectureStep {
  step: string;
  detail: string;
}

interface ArchitectureDiagramProps {
  steps: ArchitectureStep[];
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ steps }) => {
  return (
    <div className="glass-panel rounded-[26px] p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((item, idx) => {
          const isLast = idx === steps.length - 1;
          return (
            <div key={item.step} className="relative flex flex-col">
              <div className="flex-1 rounded-2xl border border-[#D7E1F2] bg-white/90 p-4 shadow-2xs transition-colors hover:border-[#A3C5F5]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#1451F5] font-mono-tech text-xs font-bold text-white">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {!isLast && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#A3C5F5] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h4 className="mt-3 text-[15px] font-bold leading-snug text-[#071536]">
                  {item.step}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#53617A]">{item.detail}</p>
              </div>

              {!isLast && (
                <div className="my-1.5 flex justify-center lg:hidden" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 text-[#1451F5]/60" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
