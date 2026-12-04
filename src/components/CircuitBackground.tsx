import React from 'react';

export const CircuitBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.16]"
    >
      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="pcb-grid"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            {/* Subtle base coordinate grid */}
            <path
              d="M 160 0 L 0 0 0 160"
              fill="none"
              stroke="#1E2D42"
              strokeWidth="0.6"
            />
            {/* Orthogonal PCB traces */}
            <path
              d="M 24 0 V 48 L 56 80 H 120"
              fill="none"
              stroke="#34D399"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            <path
              d="M 104 160 V 116 L 136 84 H 160"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
            <path
              d="M 0 120 H 36 L 64 92"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="0.8"
              strokeOpacity="0.3"
            />
            {/* Copper vias & pads */}
            <circle cx="120" cy="80" r="2.2" fill="#080C12" stroke="#34D399" strokeWidth="1" />
            <circle cx="64" cy="92" r="2" fill="#080C12" stroke="#F59E0B" strokeWidth="1" />
            <circle cx="104" cy="116" r="2" fill="#080C12" stroke="#38BDF8" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pcb-grid)" />
      </svg>
    </div>
  );
};
