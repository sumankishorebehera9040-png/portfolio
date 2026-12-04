import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {PROFILE} from '../data/profile';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenResume: () => void;
  isDetailView: boolean;
  onBackHome: () => void;
}

const NAV_ITEMS = [
  {id: 'about', label: 'About'},
  {id: 'skills', label: 'Skills'},
  {id: 'projects', label: 'Projects'},
  {id: 'education', label: 'Education'},
  {id: 'contact', label: 'Contact'},
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateSection,
  onOpenResume,
  isDetailView,
  onBackHome,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#263B56] bg-[#060A0F]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Pixel Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            if (isDetailView) {
              onBackHome();
            } else {
              window.scrollTo({top: 0, behavior: 'smooth'});
            }
          }}
          className="font-display text-base font-bold tracking-tight text-[#39FF88] phosphor-glow transition-colors hover:text-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF88] whitespace-nowrap shrink-0"
        >
          {PROFILE.shortHandle}
        </a>

        {/* Zone 2: 5 concise single-line retro text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="font-mono text-sm tracking-wide text-[#A5B8CC] transition-colors hover:text-[#39FF88] hover:underline hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF88] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="retro-btn border-[#39FF88] bg-[#39FF88]/15 px-4 py-1.5 font-display text-xs font-bold text-[#39FF88] hover:bg-[#39FF88] hover:text-[#060A0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF88] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#263B56] bg-[#0B121C] text-[#E8F1F8] hover:border-[#39FF88] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t-2 border-[#263B56] bg-[#080E16] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex min-h-[44px] items-center px-3 font-mono text-sm text-[#CBD5E1] transition-colors hover:bg-[#132033] hover:text-[#39FF88] text-left cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
