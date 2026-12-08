import React from 'react';

export const HeroGlassArtwork: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Dedicated 3D Architectural Blue Glass Artwork */}
      <img
        src="/assets/branding/hero-glass-artwork.webp"
        alt=""
        className="absolute inset-y-0 right-0 h-full w-full object-cover object-right lg:w-[82%] xl:w-[78%]"
      />

      {/* Clean Left-Side Studio Fade for Crisp Text Contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #F5F6FC 0%, rgba(245,246,252,0.96) 24%, rgba(245,246,252,0.55) 38%, rgba(245,246,252,0) 54%)',
        }}
      />

      {/* Subtle Top & Bottom Edge Integration */}
      <div
        className="absolute inset-x-0 top-0 h-16"
        style={{
          background: 'linear-gradient(180deg, rgba(245,246,252,0.55) 0%, rgba(245,246,252,0) 100%)',
        }}
      />
    </div>
  );
};

export const AIChipIllustration: React.FC = () => {
  return (
    <img
      src="/assets/branding/ai-chip.webp"
      alt="3D Isometric AI Processor"
      className="h-24 w-auto object-contain drop-shadow-[0_12px_22px_rgba(20,81,245,0.22)] sm:h-28"
    />
  );
};
