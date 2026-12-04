import React, {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FolderGit2,
  ListTodo,
} from 'lucide-react';
import {PROJECTS, ProjectItem, ProjectStatus} from '../data/projects';
import {ProjectGallery} from './ProjectGallery';

interface ProjectDetailViewProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
  onPlayTone: (type?: 'click' | 'boot' | 'confirm') => void;
}

function StatusLabel({status}: {status: ProjectStatus}) {
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#39FF88]">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        Completed
      </span>
    );
  }
  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FFB000]">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22D3EE]">
      <ListTodo className="h-3.5 w-3.5" aria-hidden="true" />
      Planned
    </span>
  );
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  onBack,
  onSelectProject,
  onPlayTone,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [project.slug]);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(project.rtlSnippet);
      setCopiedCode(true);
      onPlayTone('click');
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Top Breadcrumb & Actions */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#263B56] pb-5">
        <button
          type="button"
          onClick={() => {
            onPlayTone('click');
            onBack();
          }}
          className="retro-btn inline-flex min-h-[40px] items-center gap-2 border-[#263B56] bg-[#0B121C] px-4 py-2 font-display text-xs font-bold text-[#CBD5E1] hover:border-[#39FF88] hover:text-[#39FF88] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </button>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn inline-flex min-h-[40px] items-center gap-2 border-[#22D3EE] bg-[#22D3EE]/12 px-4 py-2 font-display text-xs font-bold text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#060A0F]"
          >
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            View on GitHub ({project.repoHint})
          </a>
        ) : (
          <span className="border-2 border-[#263B56] bg-[#0B121C] px-4 py-2 font-mono text-xs text-[#94A3B8]">
            Repository Not Yet Published
          </span>
        )}
      </div>

      {/* Header & Cover */}
      <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
              <span className="text-[#22D3EE]">{project.category}</span>
              <span className="text-[#475569]" aria-hidden="true">·</span>
              <StatusLabel status={project.status} />
            </div>

            <h1 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
              {project.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              {project.shortDescription}
            </p>
          </div>

          <div className="mt-6 border-t-2 border-[#1E2D42] pt-4">
            <p className="font-mono text-xs text-[#64748B]">Tools &amp; Technologies</p>
            <p className="mt-1 font-mono text-sm text-[#39FF88]">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        {project.coverImage ? (
          <div className="overflow-hidden retro-window bg-[#060A0F] lg:col-span-5">
            <img
              src={project.coverImage}
              alt={`${project.title} cover visualization`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex flex-col justify-center retro-window p-6 lg:col-span-5">
            <p className="font-mono text-xs text-[#22D3EE]">Module Reference</p>
            <p className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
              {project.shortTitle}
            </p>
            <p className="mt-2 font-mono text-xs text-[#94A3B8]">
              Source Module: {project.rtlFilename}
            </p>
          </div>
        )}
      </div>

      {/* 1. Project Overview & 2. Problem Statement */}
      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="retro-window p-6">
          <h2 className="font-display text-sm font-bold text-[#39FF88]">
            01. Project Overview
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {project.overview}
          </p>
        </section>

        <section className="retro-window p-6">
          <h2 className="font-display text-sm font-bold text-[#FFB000]">
            02. Problem Statement
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {project.problemStatement}
          </p>
        </section>
      </div>

      {/* 3. Architecture Diagram Summary & 4. Design Methodology */}
      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="retro-window p-6 lg:col-span-5">
          <h2 className="font-display text-sm font-bold text-[#22D3EE]">
            03. Architecture &amp; Block Organization
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            {project.architectureSummary}
          </p>
        </section>

        <section className="retro-window p-6 lg:col-span-7">
          <h2 className="font-display text-sm font-bold text-[#22D3EE]">
            04. Design Methodology
          </h2>
          <ol className="mt-3 space-y-2.5 text-sm text-[#CBD5E1]">
            {project.designMethodology.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono text-sm text-[#39FF88] pt-0.5 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* 5. RTL Implementation Code Panel */}
      <section className="mb-10 retro-window">
        <div className="flex items-center justify-between gap-4 border-b-2 border-[#263B56] bg-[#101C2B] px-5 py-3">
          <h2 className="font-display text-xs font-bold text-[#F8FAFC] sm:text-sm">
            05. RTL Implementation · {project.rtlFilename}
          </h2>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 border-2 border-[#263B56] bg-[#0B121C] px-3 py-1 font-mono text-xs text-[#CBD5E1] hover:border-[#39FF88] hover:text-[#39FF88] whitespace-nowrap cursor-pointer"
          >
            {copiedCode ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#39FF88]" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Verilog
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#E8F1F8] sm:text-sm">
          <code>{project.rtlSnippet}</code>
        </pre>
      </section>

      {/* 6. Simulation Results & 7. Verification Approach */}
      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="retro-window p-6">
          <h2 className="font-display text-sm font-bold text-[#39FF88]">
            06. Simulation Results
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
            {project.simulationResults.map((res, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-[#39FF88] pt-0.5">-</span>
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="retro-window p-6">
          <h2 className="font-display text-sm font-bold text-[#22D3EE]">
            07. Verification Approach
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            {project.verificationApproach}
          </p>
        </section>
      </div>

      {/* 8. Challenges & Solutions + 9. Key Learnings */}
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="retro-window p-6">
          <h2 className="font-display text-sm font-bold text-[#FFB000]">
            08. Challenges &amp; Solutions
          </h2>
          <div className="mt-3 space-y-4">
            {project.challengesAndSolutions.map((item, idx) => (
              <div key={idx} className="border-b-2 border-[#1E2D42] pb-3 last:border-b-0 last:pb-0">
                <p className="font-mono text-sm text-[#E8F1F8]">
                  Challenge: {item.challenge}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                  Solution: {item.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="retro-window p-6">
          <h2 className="font-display text-sm font-bold text-[#39FF88]">
            09. Key Engineering Learnings
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
            {project.keyLearnings.map((learning, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-[#39FF88] pt-0.5">-</span>
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 10. Dedicated 5-Category Project Image Gallery */}
      <section className="mb-12 border-t-2 border-[#263B56] pt-10">
        <ProjectGallery items={project.gallery} projectTitle={project.title} />
      </section>

      {/* Prev / Next Project Footer Navigation */}
      <div className="flex flex-col gap-3 border-t-2 border-[#263B56] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => {
            onPlayTone('click');
            onSelectProject(prevProject.slug);
          }}
          className="retro-btn inline-flex items-center gap-2 border-[#263B56] bg-[#0B121C] px-4 py-3 text-left font-display text-xs font-bold text-[#CBD5E1] hover:border-[#22D3EE] hover:text-[#22D3EE] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Previous: {prevProject.shortTitle}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onPlayTone('click');
            onSelectProject(nextProject.slug);
          }}
          className="retro-btn inline-flex items-center justify-end gap-2 border-[#263B56] bg-[#0B121C] px-4 py-3 text-right font-display text-xs font-bold text-[#CBD5E1] hover:border-[#39FF88] hover:text-[#39FF88] cursor-pointer"
        >
          <span>Next: {nextProject.shortTitle}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
