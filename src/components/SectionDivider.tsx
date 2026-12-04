import React from 'react';

interface SectionDividerProps {
  label?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({label}) => {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="flex items-center gap-2 py-3">
        <span className="h-2.5 w-2.5 bg-[#39FF88]" />
        <span className="h-2 w-2 bg-[#22D3EE]" />
        <span className="h-1.5 w-1.5 bg-[#FFB000]" />
        <div className="h-[2px] flex-1 bg-[#1E2D42]" />
        {label ? (
          <span className="border-2 border-[#263B56] bg-[#0B121C] px-3 py-0.5 font-display text-[11px] tracking-wider text-[#A5B8CC] whitespace-nowrap">
            {label}
          </span>
        ) : null}
        <div className="h-[2px] flex-1 bg-[#1E2D42]" />
        <span className="h-1.5 w-1.5 bg-[#FFB000]" />
        <span className="h-2 w-2 bg-[#22D3EE]" />
        <span className="h-2.5 w-2.5 bg-[#39FF88]" />
      </div>
    </div>
  );
};
