import React from 'react';
import {ProjectGalleryItem} from '../data/projects';

interface EngineeringDiagramProps {
  item: ProjectGalleryItem;
  projectTitle: string;
  compact?: boolean;
}

export const EngineeringDiagram: React.FC<EngineeringDiagramProps> = ({
  item,
  projectTitle,
  compact = false,
}) => {
  if (item.imageSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#060A0F]">
        <img
          src={item.imageSrc}
          alt={`${projectTitle} — ${item.title}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const heightClass = compact ? 'h-48 sm:h-52' : 'h-[360px] sm:h-[440px]';

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#05090E] p-4 ${heightClass}`}
    >
      {/* Top technical slot banner */}
      <div className="z-10 flex items-center justify-between gap-2 border-b border-[#1E2D42] pb-2 font-mono text-xs">
        <span className="text-[#22D3EE] truncate">{item.category}</span>
        <span className="text-[#64748B] shrink-0">Blueprint Slot · PNG Ready</span>
      </div>

      {/* Category-specific authentic SVG visualization */}
      <div className="relative my-auto flex items-center justify-center py-2">
        {item.diagramType === 'architecture' && (
          <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto" aria-hidden="true">
            <rect x="12" y="24" width="84" height="52" fill="#0B121C" stroke="#22D3EE" strokeWidth="1.8" />
            <text x="54" y="48" textAnchor="middle" fill="#E8F1F8" fontSize="10" fontFamily="Share Tech Mono">INPUT</text>
            <text x="54" y="62" textAnchor="middle" fill="#64748B" fontSize="8" fontFamily="Share Tech Mono">SYNC / REG</text>

            <path d="M96 50 H134" stroke="#39FF88" strokeWidth="1.8" />
            <polygon points="134,46 142,50 134,54" fill="#39FF88" />

            <rect x="142" y="16" width="136" height="68" fill="#0B121C" stroke="#39FF88" strokeWidth="2" />
            <text x="210" y="44" textAnchor="middle" fill="#39FF88" fontSize="10" fontFamily="Share Tech Mono">CORE RTL ENGINE</text>
            <text x="210" y="60" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="Share Tech Mono">FSM + DATAPATH</text>

            <path d="M278 50 H316" stroke="#39FF88" strokeWidth="1.8" />
            <polygon points="316,46 324,50 316,54" fill="#39FF88" />

            <rect x="324" y="24" width="84" height="52" fill="#0B121C" stroke="#FFB000" strokeWidth="1.8" />
            <text x="366" y="48" textAnchor="middle" fill="#E8F1F8" fontSize="10" fontFamily="Share Tech Mono">OUTPUT</text>
            <text x="366" y="62" textAnchor="middle" fill="#64748B" fontSize="8" fontFamily="Share Tech Mono">BUS / FLAGS</text>

            <path d="M210 84 V118 H54 V76" fill="none" stroke="#FFB000" strokeWidth="1.4" strokeDasharray="4 3" />
            <rect x="148" y="106" width="124" height="30" fill="#080D14" stroke="#263B56" strokeWidth="1.4" />
            <text x="210" y="125" textAnchor="middle" fill="#FFB000" fontSize="8.5" fontFamily="Share Tech Mono">CONTROL / FEEDBACK</text>
          </svg>
        )}

        {item.diagramType === 'schematic' && (
          <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto" aria-hidden="true">
            <path d="M20 45 H80 M20 85 H80 M20 125 H120" stroke="#22D3EE" strokeWidth="1.6" />
            <rect x="80" y="30" width="60" height="70" fill="#0B121C" stroke="#22D3EE" strokeWidth="1.8" />
            <text x="110" y="68" textAnchor="middle" fill="#E8F1F8" fontSize="9.5" fontFamily="Share Tech Mono">COMB</text>

            <path d="M140 65 H185" stroke="#39FF88" strokeWidth="1.8" />
            <polygon points="185,35 230,48 230,102 185,115" fill="#0B121C" stroke="#FFB000" strokeWidth="1.8" />
            <text x="207" y="78" textAnchor="middle" fill="#FFB000" fontSize="9" fontFamily="Share Tech Mono">MUX</text>

            <path d="M230 75 H280" stroke="#39FF88" strokeWidth="1.8" />
            <rect x="280" y="42" width="64" height="66" fill="#0B121C" stroke="#39FF88" strokeWidth="2" />
            <text x="292" y="62" fill="#94A3B8" fontSize="9" fontFamily="Share Tech Mono">D</text>
            <text x="328" y="62" fill="#39FF88" fontSize="9" fontFamily="Share Tech Mono">Q</text>
            <polygon points="280,90 290,95 280,100" fill="none" stroke="#22D3EE" strokeWidth="1.4" />
            <path d="M245 135 H268 V95 H280" fill="none" stroke="#22D3EE" strokeWidth="1.4" />
            <text x="220" y="138" fill="#22D3EE" fontSize="8.5" fontFamily="Share Tech Mono">clk</text>
            <path d="M344 58 H400" stroke="#39FF88" strokeWidth="1.8" />
          </svg>
        )}

        {item.diagramType === 'waveform' && (
          <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto" aria-hidden="true">
            <line x1="70" y1="15" x2="70" y2="155" stroke="#1E2D42" strokeWidth="1.2" />
            <line x1="140" y1="15" x2="140" y2="155" stroke="#1E2D42" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="210" y1="15" x2="210" y2="155" stroke="#1E2D42" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="280" y1="15" x2="280" y2="155" stroke="#1E2D42" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="350" y1="15" x2="350" y2="155" stroke="#1E2D42" strokeWidth="0.8" strokeDasharray="3 3" />

            <text x="10" y="38" fill="#94A3B8" fontSize="9.5" fontFamily="Share Tech Mono">clk</text>
            <path
              d="M70 42 H95 V24 H120 V42 H145 V24 H170 V42 H195 V24 H220 V42 H245 V24 H270 V42 H295 V24 H320 V42 H345 V24 H370 V42 H395"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="1.8"
            />

            <text x="10" y="76" fill="#94A3B8" fontSize="9.5" fontFamily="Share Tech Mono">valid</text>
            <path
              d="M70 80 H120 V62 H270 V80 H320 V62 H370 V80 H395"
              fill="none"
              stroke="#39FF88"
              strokeWidth="1.8"
            />

            <text x="10" y="114" fill="#94A3B8" fontSize="9.5" fontFamily="Share Tech Mono">data[7:0]</text>
            <polygon points="75,110 85,100 135,100 145,110 135,120 85,120" fill="#0B121C" stroke="#FFB000" strokeWidth="1.5" />
            <text x="110" y="113" textAnchor="middle" fill="#FFB000" fontSize="8.5" fontFamily="Share Tech Mono">0xA5</text>
            <polygon points="145,110 155,100 265,100 275,110 265,120 155,120" fill="#0B121C" stroke="#39FF88" strokeWidth="1.5" />
            <text x="210" y="113" textAnchor="middle" fill="#39FF88" fontSize="8.5" fontFamily="Share Tech Mono">0x3C</text>
            <polygon points="275,110 285,100 385,100 395,110 385,120 285,120" fill="#0B121C" stroke="#22D3EE" strokeWidth="1.5" />
            <text x="335" y="113" textAnchor="middle" fill="#22D3EE" fontSize="8.5" fontFamily="Share Tech Mono">0x7F</text>

            <text x="10" y="148" fill="#94A3B8" fontSize="9.5" fontFamily="Share Tech Mono">done</text>
            <path d="M70 150 H270 V134 H320 V150 H395" fill="none" stroke="#FFB000" strokeWidth="1.8" />
          </svg>
        )}

        {item.diagramType === 'testbench' && (
          <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto" aria-hidden="true">
            <rect x="20" y="16" width="380" height="138" fill="#0B121C" stroke="#263B56" strokeWidth="1.6" />
            <text x="36" y="40" fill="#22D3EE" fontSize="10" fontFamily="Share Tech Mono">$ iverilog -o sim.vvp rtl/*.v tb/*.v &amp;&amp; vvp sim.vvp</text>
            <text x="36" y="64" fill="#94A3B8" fontSize="9.5" fontFamily="Share Tech Mono">[TB] Reset &amp; initialization sequence ...... OK</text>
            <text x="36" y="84" fill="#94A3B8" fontSize="9.5" fontFamily="Share Tech Mono">[TB] Directed corner-case vectors ......... OK</text>
            <text x="36" y="104" fill="#94A3B8" fontSize="9.5" fontFamily="Share Tech Mono">[TB] Scoreboard reference comparison ...... OK</text>
            <text x="36" y="132" fill="#39FF88" fontSize="10.5" fontFamily="Share Tech Mono" fontWeight="600">
              RESULT: ALL CHECKS PASSED (0 MISMATCHES)
            </text>
          </svg>
        )}

        {item.diagramType === 'synthesis' && (
          <svg viewBox="0 0 420 170" className="w-full max-w-[420px] h-auto" aria-hidden="true">
            <rect x="20" y="18" width="175" height="134" fill="#0B121C" stroke="#263B56" strokeWidth="1.6" />
            <text x="32" y="38" fill="#22D3EE" fontSize="10" fontFamily="Share Tech Mono">UTILIZATION SUMMARY</text>
            <rect x="32" y="54" width="145" height="10" fill="#132033" />
            <rect x="32" y="54" width="64" height="10" fill="#39FF88" />
            <text x="32" y="80" fill="#94A3B8" fontSize="9" fontFamily="Share Tech Mono">Slice LUTs · Mapped</text>
            <rect x="32" y="94" width="145" height="10" fill="#132033" />
            <rect x="32" y="94" width="48" height="10" fill="#22D3EE" />
            <text x="32" y="120" fill="#94A3B8" fontSize="9" fontFamily="Share Tech Mono">Slice Regs · Synchronous</text>

            <rect x="215" y="18" width="185" height="134" fill="#0B121C" stroke="#263B56" strokeWidth="1.6" />
            <text x="228" y="38" fill="#FFB000" fontSize="10" fontFamily="Share Tech Mono">TIMING &amp; LINT CHECK</text>
            <text x="228" y="66" fill="#E8F1F8" fontSize="9.5" fontFamily="Share Tech Mono">Inferred Latches : 0</text>
            <text x="228" y="88" fill="#E8F1F8" fontSize="9.5" fontFamily="Share Tech Mono">CDC Paths        : Guarded</text>
            <text x="228" y="110" fill="#39FF88" fontSize="9.5" fontFamily="Share Tech Mono">Setup / Hold     : Clean</text>
          </svg>
        )}
      </div>

      {/* Bottom metrics bar */}
      <div className="z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E2D42] pt-2 font-mono text-xs text-[#94A3B8]">
        <span className="truncate">{item.title}</span>
        {item.metrics && item.metrics.length > 0 && (
          <span className="text-[#39FF88] truncate">{item.metrics[0]}</span>
        )}
      </div>
    </div>
  );
};
