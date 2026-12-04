import {useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {CircuitBackground} from './components/CircuitBackground';
import {ContactSection} from './components/ContactSection';
import {EducationSection} from './components/EducationSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProjectDetailView} from './components/ProjectDetailView';
import {ProjectsSection} from './components/ProjectsSection';
import {ResumeModal} from './components/ResumeModal';
import {SectionDivider} from './components/SectionDivider';
import {SkillsSection} from './components/SkillsSection';
import {PROJECTS} from './data/projects';
import {playRetroTone} from './utils/sound';

function getSlugFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#\/project\/([a-z0-9-]+)$/i);
  if (match) {
    const found = PROJECTS.find((p) => p.slug === match[1]);
    return found ? found.slug : null;
  }
  return null;
}

export default function App() {
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(() =>
    getSlugFromHash(),
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false); // Disabled by default per spec
  const [crtEnabled, setCrtEnabled] = useState(true);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveProjectSlug(getSlugFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePlayTone = useCallback(
    (type: 'click' | 'boot' | 'confirm' = 'click') => {
      playRetroTone(soundEnabled, type);
    },
    [soundEnabled],
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playRetroTone(true, 'confirm');
      }
      return next;
    });
  }, []);

  const handleSelectProject = useCallback((slug: string) => {
    setActiveProjectSlug(slug);
    window.location.hash = `#/project/${slug}`;
  }, []);

  const handleBackHome = useCallback(() => {
    setActiveProjectSlug(null);
    if (window.location.hash.startsWith('#/project/')) {
      history.pushState(null, '', window.location.pathname);
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      handlePlayTone('click');
      if (activeProjectSlug) {
        setActiveProjectSlug(null);
        history.pushState(null, '', window.location.pathname);
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth'});
        }, 60);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth'});
      }
    },
    [activeProjectSlug, handlePlayTone],
  );

  const activeProject = activeProjectSlug
    ? PROJECTS.find((p) => p.slug === activeProjectSlug) ?? null
    : null;

  return (
    <div className="relative min-h-screen bg-[#060A0F] text-[#E8F1F8]">
      {/* Subtle PCB Background */}
      <CircuitBackground />

      {/* Subtle Optional CRT Scanline & Vignette Overlay */}
      {crtEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 opacity-75"
        >
          <div className="crt-scanlines h-full w-full opacity-[0.28]" />
          <div className="crt-vignette absolute inset-0" />
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        onNavigateSection={handleNavigateSection}
        onOpenResume={() => setResumeOpen(true)}
        isDetailView={Boolean(activeProject)}
        onBackHome={handleBackHome}
      />

      {/* Main Content */}
      <main className="relative z-10">
        {activeProject ? (
          <ProjectDetailView
            project={activeProject}
            onBack={handleBackHome}
            onSelectProject={handleSelectProject}
            onPlayTone={handlePlayTone}
          />
        ) : (
          <>
            <HeroSection
              onExploreProjects={() => handleNavigateSection('projects')}
              onOpenResume={() => setResumeOpen(true)}
              onSelectProject={handleSelectProject}
              onNavigateSection={handleNavigateSection}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
              crtEnabled={crtEnabled}
              onToggleCrt={() => setCrtEnabled((prev) => !prev)}
              onPlayTone={handlePlayTone}
            />

            <SectionDivider label="01 · Profile" />
            <AboutSection />

            <SectionDivider label="02 · Capabilities" />
            <SkillsSection />

            <SectionDivider label="03 · Hardware Archive" />
            <ProjectsSection
              onSelectProject={handleSelectProject}
              onPlayTone={handlePlayTone}
            />

            <SectionDivider label="04 · Education" />
            <EducationSection />

            <SectionDivider label="05 · Terminal" />
            <ContactSection
              onOpenResume={() => setResumeOpen(true)}
              onPlayTone={handlePlayTone}
            />
          </>
        )}
      </main>

      <div className="relative z-10">
        <Footer onNavigateSection={handleNavigateSection} />
      </div>

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
