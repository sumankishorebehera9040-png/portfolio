import React from 'react';
import {GraduationCap} from 'lucide-react';
import {EDUCATION} from '../data/profile';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-8">
        <p className="font-mono text-sm tracking-wider text-[#FFB000]">
          04. Academic &amp; Technical Journey
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          Education &amp; Coursework
        </h2>
      </div>

      {/* Primary Degree Window */}
      <div className="mb-8 retro-window p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#39FF88] bg-[#39FF88]/10 text-[#39FF88]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 font-mono text-base text-[#22D3EE]">
                {EDUCATION.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                {EDUCATION.location} · Focus: {EDUCATION.focus}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Learning Progression Timeline */}
        <div className="lg:col-span-6">
          <h3 className="mb-4 font-display text-xs font-bold text-[#CBD5E1]">
            Technical Learning Timeline
          </h3>
          <div className="space-y-4">
            {EDUCATION.learningMilestones.map((item) => (
              <div
                key={item.phase}
                className="retro-window p-5"
              >
                <span className="font-mono text-xs text-[#39FF88]">
                  {item.phase}
                </span>
                <h4 className="mt-1.5 font-display text-sm font-bold text-[#F8FAFC]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Relevant Coursework Grid */}
        <div className="lg:col-span-6">
          <h3 className="mb-4 font-display text-xs font-bold text-[#CBD5E1]">
            Relevant Undergraduate Coursework
          </h3>
          <div className="divide-y-2 divide-[#1E2D42] retro-window">
            {EDUCATION.coursework.map((course, idx) => (
              <div key={course.name} className="p-4 sm:px-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm text-[#FFB000] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="font-display text-xs font-bold text-[#F8FAFC]">
                      {course.name}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                      {course.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
