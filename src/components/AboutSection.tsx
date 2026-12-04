import React from 'react';
import {PROFILE, TECHNICAL_INTERESTS} from '../data/profile';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-8">
        <p className="font-mono text-sm tracking-wider text-[#39FF88]">
          01. System Information
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          About Suman Kishore Behera
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Retro System Information Panel */}
        <div className="retro-window lg:col-span-5">
          <div className="flex items-center justify-between border-b-2 border-[#263B56] bg-[#101C2B] px-5 py-3">
            <h3 className="font-display text-xs font-bold text-[#E8F1F8]">
              System Profile Specs
            </h3>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 border border-[#22D3EE]/60 bg-[#0B121C]" />
              <span className="h-2.5 w-2.5 border border-[#39FF88]/60 bg-[#39FF88]/25" />
            </div>
          </div>
          <div className="divide-y divide-[#1E2D42] px-5 py-2 font-mono text-sm">
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <span className="text-[#64748B]">Name</span>
              <span className="text-[#E8F1F8]">{PROFILE.name}</span>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <span className="text-[#64748B]">Degree</span>
              <span className="text-[#E8F1F8]">{PROFILE.degree}</span>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:text-right">
              <span className="text-[#64748B] shrink-0">College</span>
              <span className="text-[#E8F1F8]">{PROFILE.college}</span>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <span className="text-[#64748B]">Location</span>
              <span className="text-[#E8F1F8]">{PROFILE.location}</span>
            </div>
            <div className="flex flex-col gap-1 py-3">
              <span className="text-[#64748B]">Target Roles</span>
              <span className="text-[#39FF88]">
                {PROFILE.targetRoles.join(' · ')}
              </span>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <span className="text-[#64748B]">Domain</span>
              <span className="text-[#22D3EE]">{PROFILE.domain}</span>
            </div>
          </div>
        </div>

        {/* Narrative & Technical Interest Cards */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="space-y-4 text-base leading-relaxed text-[#CBD5E1]">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {TECHNICAL_INTERESTS.map((interest) => (
              <article
                key={interest.id}
                className="retro-window retro-window-hover p-4"
              >
                <h3 className="font-display text-xs font-bold text-[#F8FAFC]">
                  {interest.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {interest.summary}
                </p>
                <p className="mt-3 font-mono text-xs text-[#22D3EE]">
                  {interest.keywords.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
