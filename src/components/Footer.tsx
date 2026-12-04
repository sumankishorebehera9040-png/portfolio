import React from 'react';
import {PROFILE} from '../data/profile';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigateSection}) => {
  return (
    <footer className="border-t-2 border-[#263B56] bg-[#060A0F]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-[#E8F1F8]">
            {PROFILE.name}
          </p>
          <p className="mt-1 font-mono text-xs text-[#64748B]">
            {PROFILE.title} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-sm text-[#94A3B8]">
          <button
            type="button"
            onClick={() => onNavigateSection('about')}
            className="hover:text-[#39FF88] cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('projects')}
            className="hover:text-[#39FF88] cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            className="hover:text-[#39FF88] cursor-pointer"
          >
            Contact
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#22D3EE]"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};
