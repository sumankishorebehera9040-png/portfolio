import React, {useState} from 'react';
import {Maximize2} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GalleryCategory,
  ProjectGalleryItem,
} from '../data/projects';
import {EngineeringDiagram} from './EngineeringDiagram';
import {LightboxModal} from './LightboxModal';

interface ProjectGalleryProps {
  items: ProjectGalleryItem[];
  projectTitle: string;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  items,
  projectTitle,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const handleOpen = (index: number) => {
    setActiveIndex(index);
  };

  const handlePrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + visibleItems.length) % visibleItems.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % visibleItems.length);
  };

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
            Engineering Artifacts &amp; Screenshot Gallery
          </h3>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Click any schematic, waveform, or report panel to inspect full-screen. Replaceable PNG screenshot slots are configured per artifact.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter project gallery by artifact category"
        className="mb-6 flex flex-wrap gap-1.5 retro-window p-1.5"
      >
        {(['All', ...GALLERY_CATEGORIES] as const).map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#22D3EE] text-[#060A0F] font-bold'
                  : 'text-[#A5B8CC] hover:text-[#E8F1F8]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive Artifact Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleOpen(idx)}
            className="group flex flex-col retro-window retro-window-hover text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF88] cursor-pointer"
          >
            <div className="relative w-full overflow-hidden border-b-2 border-[#263B56]">
              <EngineeringDiagram
                item={item}
                projectTitle={projectTitle}
                compact
              />
              <span
                aria-hidden="true"
                className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 border-2 border-[#263B56] bg-[#060A0F]/95 px-2.5 py-1 font-display text-[10px] font-bold text-[#E8F1F8] transition-colors group-hover:border-[#39FF88] group-hover:text-[#39FF88]"
              >
                <Maximize2 className="h-3 w-3" />
                Inspect
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <p className="font-mono text-xs text-[#22D3EE]">
                  {item.category}
                </p>
                <h4 className="mt-1 font-display text-xs font-bold text-[#F8FAFC] group-hover:text-[#39FF88] transition-colors">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={activeIndex}
        projectTitle={projectTitle}
        onClose={() => setActiveIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
};
