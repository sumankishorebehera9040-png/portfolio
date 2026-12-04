import React, {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {ProjectGalleryItem} from '../data/projects';
import {EngineeringDiagram} from './EngineeringDiagram';

interface LightboxModalProps {
  items: ProjectGalleryItem[];
  activeIndex: number | null;
  projectTitle: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  projectTitle,
  onClose,
  onPrev,
  onNext,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen && activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !activeItem || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeItem.title} preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020407]/92 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col retro-window"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b-2 border-[#263B56] bg-[#101C2B] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#22D3EE] truncate">
              {activeItem.category} · {activeIndex + 1} / {items.length}
            </p>
            <h3 className="font-display text-sm font-bold text-[#F8FAFC] truncate sm:text-base">
              {activeItem.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#263B56] bg-[#0B121C] text-[#CBD5E1] transition-colors hover:border-[#39FF88] hover:text-[#39FF88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF88] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Media Viewport */}
        <div className="border-b-2 border-[#263B56] bg-[#060A0F]">
          <EngineeringDiagram item={activeItem} projectTitle={projectTitle} />
        </div>

        {/* Description & Navigation Footer */}
        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {activeItem.description}
            </p>
            {activeItem.metrics && activeItem.metrics.length > 0 && (
              <p className="mt-2 font-mono text-xs text-[#39FF88]">
                {activeItem.metrics.join(' · ')}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous gallery item"
              className="retro-btn inline-flex min-h-[40px] items-center gap-1.5 border-[#263B56] bg-[#0B121C] px-3.5 py-2 font-display text-xs font-bold text-[#E8F1F8] hover:border-[#22D3EE] hover:text-[#22D3EE] whitespace-nowrap cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next gallery item"
              className="retro-btn inline-flex min-h-[40px] items-center gap-1.5 border-[#263B56] bg-[#0B121C] px-3.5 py-2 font-display text-xs font-bold text-[#E8F1F8] hover:border-[#22D3EE] hover:text-[#22D3EE] whitespace-nowrap cursor-pointer"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
