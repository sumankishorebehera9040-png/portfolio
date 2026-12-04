import React, {useState} from 'react';
import {SKILLS, SkillItem} from '../data/profile';

type SkillFilter = 'All' | SkillItem['category'];

const CATEGORIES: SkillFilter[] = [
  'All',
  'HDL & Verification',
  'VLSI & Architecture',
  'EDA & Tooling',
  'Software & Workflow',
];

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillFilter>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-sm tracking-wider text-[#22D3EE]">
            02. Hardware &amp; Tooling Matrix
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Technical Skills
          </h2>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-1.5 retro-window p-1.5"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#39FF88] text-[#060A0F] font-bold'
                    : 'text-[#A5B8CC] hover:text-[#E8F1F8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSkills.map((skill) => {
          const levelColor =
            skill.label === 'Proficient'
              ? 'bg-[#39FF88]'
              : skill.label === 'Working Knowledge'
                ? 'bg-[#22D3EE]'
                : 'bg-[#FFB000]';

          const labelTextColor =
            skill.label === 'Proficient'
              ? 'text-[#39FF88]'
              : skill.label === 'Working Knowledge'
                ? 'text-[#22D3EE]'
                : 'text-[#FFB000]';

          return (
            <div
              key={skill.name}
              className="flex flex-col justify-between retro-window retro-window-hover p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-sm font-bold text-[#F8FAFC]">
                    {skill.name}
                  </h3>
                  <span className={`font-mono text-xs shrink-0 ${labelTextColor}`}>
                    {skill.label}
                  </span>
                </div>

                <p className="mt-1.5 font-mono text-xs text-[#64748B]">
                  {skill.category}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {skill.focus}
                </p>
              </div>

              {/* Stepped Retro Segment Progress Indicator */}
              <div className="mt-5 pt-3 border-t-2 border-[#1E2D42]">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="grid flex-1 grid-cols-5 gap-1.5"
                    aria-label={`${skill.name} proficiency ${skill.level} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((segment) => (
                      <span
                        key={segment}
                        className={`h-2.5 border border-[#060A0F] ${
                          segment <= skill.level ? levelColor : 'bg-[#132033]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                    {skill.level}/5
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
