import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  Trophy,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AchievementItem } from '../data/portfolio';

interface AchievementDetailModalProps {
  achievement: AchievementItem | null;
  initialImageIndex?: number;
  onClose: () => void;
}

export const AchievementDetailModal: React.FC<AchievementDetailModalProps> = ({
  achievement,
  initialImageIndex = 0,
  onClose,
}) => {
  const [imageIndex, setImageIndex] = useState(initialImageIndex);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setImageIndex(initialImageIndex);
    setZoom(1);
    setIsFullscreen(false);
  }, [achievement, initialImageIndex]);

  useEffect(() => {
    if (!achievement) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft') {
        setImageIndex((prev) => (prev - 1 + achievement.images.length) % achievement.images.length);
        setZoom(1);
      } else if (e.key === 'ArrowRight') {
        setImageIndex((prev) => (prev + 1) % achievement.images.length);
        setZoom(1);
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)));
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [achievement, isFullscreen, onClose]);

  if (!achievement) return null;

  const images = achievement.images;
  const activeImage = images[imageIndex] || images[0];
  const isFirstPrize = achievement.awardRank === 'first';

  const goPrev = () => {
    setImageIndex((prev) => (prev - 1 + images.length) % images.length);
    setZoom(1);
  };

  const goNext = () => {
    setImageIndex((prev) => (prev + 1) % images.length);
    setZoom(1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 48) {
      if (diff > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071536]/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className={`relative flex w-full flex-col overflow-hidden border border-white/85 bg-[#F5F6FC]/95 shadow-[0_32px_72px_-16px_rgba(7,21,54,0.45)] backdrop-blur-2xl transition-all duration-200 ${
          isFullscreen
            ? 'h-full max-w-none rounded-2xl'
            : 'max-h-[92vh] max-w-5xl rounded-[28px]'
        }`}
      >
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D7E1F2] bg-white/85 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase ${
                  isFirstPrize
                    ? 'border border-[#E5C158] bg-[#FFF8E1] text-[#8A6100]'
                    : 'border border-[#CBD5E1] bg-[#F1F5F9] text-[#334155]'
                }`}
              >
                {isFirstPrize ? (
                  <Trophy className="h-3.5 w-3.5 text-[#B7791F]" aria-hidden="true" />
                ) : (
                  <Award className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
                )}
                <span>{achievement.award}</span>
              </span>

              {achievement.recognition && (
                <span className="rounded-full border border-[#D7E1F2] bg-[#E8F0FE] px-3 py-1 text-xs font-semibold text-[#1451F5]">
                  {achievement.recognition}
                </span>
              )}

              <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#53617A] uppercase">
                {achievement.category}
              </span>
            </div>

            <h3
              id="achievement-modal-title"
              className="font-serif-editorial mt-2 text-2xl font-bold text-[#071536] sm:text-[26px]"
            >
              {achievement.title} — {achievement.event}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
              disabled={zoom <= 1}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#D7E1F2] bg-white text-[#0B1535] transition-colors hover:border-[#A3C5F5] hover:text-[#1451F5] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Zoom out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>

            <span className="hidden min-w-[44px] text-center font-mono-tech text-xs font-semibold text-[#53617A] sm:inline-block">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
              disabled={zoom >= 2.5}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#D7E1F2] bg-white text-[#0B1535] transition-colors hover:border-[#A3C5F5] hover:text-[#1451F5] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Zoom in"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            {zoom > 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#D7E1F2] bg-white text-[#0B1535] transition-colors hover:border-[#A3C5F5] hover:text-[#1451F5]"
                aria-label="Reset zoom"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#D7E1F2] bg-white text-[#0B1535] transition-colors hover:border-[#A3C5F5] hover:text-[#1451F5]"
              aria-label={isFullscreen ? 'Exit full screen view' : 'Full screen image view'}
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="ml-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#071536] text-white transition-colors hover:bg-[#1451F5]"
              aria-label="Close achievement viewer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex flex-1 flex-col overflow-y-auto">
          {/* Image Stage */}
          <div
            className={`relative flex items-center justify-center overflow-auto bg-[#071536]/95 p-4 sm:p-6 ${
              isFullscreen ? 'flex-1 min-h-[62vh]' : 'min-h-[340px] sm:min-h-[430px]'
            }`}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#071536]/80 text-white shadow-lg backdrop-blur-sm transition-all hover:bg-[#1451F5] sm:left-5"
                aria-label="Previous achievement image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <img
              src={activeImage.src}
              alt={`${achievement.title} — ${activeImage.caption}`}
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
              }}
              className={`w-auto max-w-full rounded-xl object-contain shadow-2xl transition-transform duration-200 ${
                isFullscreen ? 'max-h-[72vh]' : 'max-h-[420px] sm:max-h-[480px]'
              }`}
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#071536]/80 text-white shadow-lg backdrop-blur-sm transition-all hover:bg-[#1451F5] sm:right-5"
                aria-label="Next achievement image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}

            {/* Image Indicator Pill */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-[#071536]/85 px-3.5 py-1 font-mono-tech text-xs font-medium text-white backdrop-blur-sm">
              {imageIndex + 1} / {images.length} · {activeImage.caption}
            </div>
          </div>

          {/* Bottom Details & Thumbnail Strip */}
          {!isFullscreen && (
            <div className="grid grid-cols-1 gap-6 bg-white/80 p-5 sm:p-7 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#53617A]">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-[#1451F5]" aria-hidden="true" />
                    <span>
                      {achievement.organization}
                      {achievement.organizedBy ? ` (${achievement.organizedBy})` : ''}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#1451F5]" aria-hidden="true" />
                    <span>{achievement.date}</span>
                  </span>
                  {achievement.eventType && (
                    <span className="rounded-md bg-[#DFE8FA]/70 px-2 py-0.5 text-[11px] font-semibold text-[#1E2B4D]">
                      {achievement.eventType}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#45536E] sm:text-[15px]">
                  {achievement.description}
                </p>
              </div>

              {/* Thumbnail Switcher */}
              <div className="flex flex-col gap-2 lg:col-span-5">
                <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#53617A] uppercase">
                  Event Photographs &amp; Certificate
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {images.map((img, idx) => {
                    const isSelected = idx === imageIndex;
                    return (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => {
                          setImageIndex(idx);
                          setZoom(1);
                        }}
                        className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'border-[#1451F5] bg-[#E8F0FE]/60 ring-2 ring-[#1451F5]/20'
                            : 'border-[#D7E1F2] bg-white hover:border-[#A3C5F5]'
                        }`}
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF3FC]">
                          <img
                            src={img.src}
                            alt={img.caption}
                            className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
                          />
                        </div>
                        <span className="line-clamp-1 px-2.5 py-1.5 text-[11.5px] font-semibold text-[#0B1535]">
                          {img.caption}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
