import React, {useEffect} from 'react';
import {Download, Printer, X} from 'lucide-react';
import {EDUCATION, PROFILE, SKILLS} from '../data/profile';
import {PROJECTS} from '../data/projects';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({isOpen, onClose}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const featuredProjects = PROJECTS.filter((p) => p.featured);

  const handleDownloadTxt = () => {
    const content = [
      PROFILE.name.toUpperCase(),
      PROFILE.title,
      `Location: ${PROFILE.location}`,
      `Email: ${PROFILE.email}`,
      `GitHub: ${PROFILE.githubUrl}`,
      `Portfolio: https://${PROFILE.domain}`,
      '',
      'OBJECTIVE',
      PROFILE.tagline,
      `Target Roles: ${PROFILE.targetRoles.join(', ')}`,
      '',
      'EDUCATION',
      `${EDUCATION.degree}`,
      `${EDUCATION.institution} — ${EDUCATION.location}`,
      `Relevant Coursework: ${EDUCATION.coursework.map((c) => c.name).join(', ')}`,
      '',
      'TECHNICAL SKILLS',
      SKILLS.map((s) => `- ${s.name} (${s.label}): ${s.focus}`).join('\n'),
      '',
      'VLSI & RTL PROJECTS',
      featuredProjects
        .map(
          (p) =>
            `- ${p.title} [${p.status}]\n  ${p.shortDescription}\n  Tools: ${p.technologies.join(', ')}`,
        )
        .join('\n\n'),
      '',
      'ADDITIONAL DIGITAL DESIGN MODULES',
      PROJECTS.filter((p) => !p.featured)
        .map((p) => `- ${p.title} [${p.status}]: ${p.shortDescription}`)
        .join('\n'),
    ].join('\n');

    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Suman_Kishore_Behera_VLSI_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020407]/92 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col retro-window"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#263B56] bg-[#101C2B] px-5 py-3.5">
          <div>
            <p className="font-mono text-xs text-[#39FF88]">Curriculum Vitae</p>
            <h2 className="font-display text-sm font-bold text-[#F8FAFC] sm:text-base">
              {PROFILE.name} — VLSI / RTL Resume
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="retro-btn inline-flex items-center gap-1.5 border-[#39FF88] bg-[#39FF88] px-3.5 py-1.5 font-display text-xs font-bold text-[#060A0F] hover:bg-[#6EE7B7] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download TXT
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="retro-btn inline-flex items-center gap-1.5 border-[#263B56] bg-[#0B121C] px-3.5 py-1.5 font-display text-xs font-bold text-[#E8F1F8] hover:border-[#22D3EE] hover:text-[#22D3EE] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-8 w-8 items-center justify-center border-2 border-[#263B56] bg-[#0B121C] text-[#94A3B8] hover:border-[#39FF88] hover:text-[#F8FAFC] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Content */}
        <div className="overflow-y-auto p-6 space-y-6 text-sm text-[#CBD5E1]">
          <div className="border-b-2 border-[#1E2D42] pb-4">
            <h3 className="font-display text-xl font-bold text-[#F8FAFC]">{PROFILE.name}</h3>
            <p className="mt-1 font-mono text-base text-[#39FF88]">{PROFILE.title}</p>
            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
              {PROFILE.location} · {PROFILE.email} · {PROFILE.githubUrl}
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-wide text-[#22D3EE]">
              Education
            </h4>
            <p className="mt-1.5 font-semibold text-[#F8FAFC]">{EDUCATION.degree}</p>
            <p className="text-xs text-[#94A3B8]">{EDUCATION.institution}</p>
            <p className="mt-1 text-xs text-[#CBD5E1]">
              Relevant Coursework: {EDUCATION.coursework.map((c) => c.name).join(' · ')}
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-wide text-[#22D3EE]">
              Technical Skills
            </h4>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SKILLS.map((skill) => (
                <div key={skill.name} className="text-xs">
                  <span className="font-mono text-sm text-[#F8FAFC]">{skill.name}</span>
                  <span className="text-[#64748B]"> ({skill.label})</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-wide text-[#22D3EE]">
              Featured Hardware &amp; RTL Projects
            </h4>
            <div className="mt-2 space-y-3">
              {featuredProjects.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-sm text-[#F8FAFC]">
                      {project.title}
                    </span>
                    <span className="font-mono text-xs text-[#FFB000]">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                    {project.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
