import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ProjectScreenshot } from '../data/projects';

interface ProjectLightboxProps {
  screenshots: ProjectScreenshot[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  screenshots,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const [zoom, setZoom] = useState(1);
  const [imgLoaded, setImgLoaded] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < screenshots.length;
  const activeItem = isOpen ? screenshots[currentIndex] : null;

  useEffect(() => {
    setZoom(1);
    setImgLoaded(false);
  }, [currentIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && currentIndex !== null) {
        const prev = (currentIndex - 1 + screenshots.length) % screenshots.length;
        onNavigate(prev);
      } else if (e.key === 'ArrowRight' && currentIndex !== null) {
        const next = (currentIndex + 1) % screenshots.length;
        onNavigate(next);
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)));
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, screenshots.length, onClose, onNavigate]);

  if (!isOpen || !activeItem || currentIndex === null) return null;

  const goPrev = () => {
    onNavigate((currentIndex - 1 + screenshots.length) % screenshots.length);
  };

  const goNext = () => {
    onNavigate((currentIndex + 1) % screenshots.length);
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
      className="fixed inset-0 z-50 flex flex-col bg-[#071536]/92 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot viewer: ${activeItem.title}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white sm:px-6">
        <div className="min-w-0 pr-4">
          <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#A3C5F5] uppercase">
            {currentIndex + 1} / {screenshots.length} · {activeItem.group}
          </p>
          <h3 className="truncate text-base font-bold sm:text-lg">{activeItem.title}</h3>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
            disabled={zoom <= 1}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Zoom out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <span className="hidden min-w-[46px] text-center font-mono-tech text-xs text-white/85 sm:inline-block">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
            disabled={zoom >= 2.5}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Zoom in"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Reset zoom"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="ml-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/15 text-white transition-colors hover:bg-white/25"
            aria-label="Close screenshot viewer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Image Viewport */}
      <div className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
        <button
          type="button"
          onClick={goPrev}
          className="fixed left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#071536]/80 text-white shadow-lg backdrop-blur-sm transition-all hover:bg-[#1451F5] sm:left-6"
          aria-label="Previous screenshot"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative flex max-h-full max-w-full items-center justify-center">
          {!imgLoaded && (
            <div className="flex h-48 w-72 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-white/70">
              Loading screenshot...
            </div>
          )}
          <img
            src={activeItem.src}
            alt={`${activeItem.title} — ${activeItem.description}`}
            onLoad={() => setImgLoaded(true)}
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'center center',
            }}
            className={`max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl transition-transform duration-200 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          className="fixed right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#071536]/80 text-white shadow-lg backdrop-blur-sm transition-all hover:bg-[#1451F5] sm:right-6"
          aria-label="Next screenshot"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom Caption Bar */}
      <div className="border-t border-white/10 bg-[#071536]/95 px-4 py-3 text-center text-white sm:px-6">
        <p className="mx-auto max-w-3xl text-sm text-[#DFE8FA]">{activeItem.description}</p>
      </div>
    </div>
  );
};
