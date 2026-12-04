import React, {useState} from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cpu,
  FolderGit2,
  ListTodo,
} from 'lucide-react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  ProjectStatus,
} from '../data/projects';

interface ProjectsSectionProps {
  onSelectProject: (slug: string) => void;
  onPlayTone: (type?: 'click' | 'boot' | 'confirm') => void;
}

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Processor Architecture',
  'Serial Interfaces',
  'Memory & CDC',
  'Arithmetic & Logic',
  'Physical Design',
];

const STATUS_FILTERS: ('All' | ProjectStatus)[] = [
  'All',
  'Completed',
  'In Progress',
  'Planned',
];

function StatusDisplay({status}: {status: ProjectStatus}) {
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

function ProjectCoverImage({project}: {project: ProjectItem}) {
  const [imgError, setImgError] = useState(false);

  if (!project.coverImage || imgError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#060A0F] p-6 text-center">
        <Cpu className="h-8 w-8 text-[#22D3EE]" aria-hidden="true" />
        <p className="mt-2 font-mono text-xs text-[#94A3B8]">
          {project.shortTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={project.coverImage}
      alt={`${project.title} hardware visualization`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onPlayTone,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProjectCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');

  const matchesFilter = (p: ProjectItem) =>
    (categoryFilter === 'All' || p.category === categoryFilter) &&
    (statusFilter === 'All' || p.status === statusFilter);

  const featuredProjects = PROJECTS.filter((p) => p.featured && matchesFilter(p));
  const moduleProjects = PROJECTS.filter((p) => !p.featured && matchesFilter(p));

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-sm tracking-wider text-[#39FF88]">
            03. Silicon &amp; RTL Archive
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Featured VLSI Projects &amp; RTL Modules
          </h2>
        </div>

        {/* Status Filter */}
        <div
          role="group"
          aria-label="Filter projects by status"
          className="flex flex-wrap gap-1 retro-window p-1 self-start lg:self-auto"
        >
          {STATUS_FILTERS.map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => {
                  onPlayTone('click');
                  setStatusFilter(status);
                }}
                className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#39FF88] text-[#060A0F] font-bold'
                    : 'text-[#A5B8CC] hover:text-[#E8F1F8]'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-1.5 retro-window p-1.5"
      >
        {CATEGORIES.map((category) => {
          const active = categoryFilter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                onPlayTone('click');
                setCategoryFilter(category);
              }}
              className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#22D3EE] text-[#060A0F] font-bold'
                  : 'text-[#A5B8CC] hover:text-[#E8F1F8]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Featured Projects Grid */}
      {featuredProjects.length > 0 && (
        <div className="mb-12">
          <h3 className="mb-4 font-display text-xs font-bold tracking-wide text-[#CBD5E1]">
            Featured Architecture &amp; Protocol Designs
          </h3>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col retro-window retro-window-hover"
              >
                {/* Retro Window Titlebar */}
                <div className="flex items-center justify-between border-b-2 border-[#263B56] bg-[#101C2B] px-4 py-2">
                  <span className="font-mono text-xs text-[#A5B8CC] truncate">
                    {project.rtlFilename}
                  </span>
                  <StatusDisplay status={project.status} />
                </div>

                {/* Cover Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#263B56] bg-[#060A0F]">
                  <ProjectCoverImage project={project} />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs text-[#22D3EE]">
                      {project.category}
                    </p>

                    <h4 className="mt-2 font-display text-lg font-bold text-[#F8FAFC] group-hover:text-[#39FF88] transition-colors">
                      {project.title}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {project.shortDescription}
                    </p>

                    <p className="mt-4 font-mono text-xs leading-relaxed text-[#94A3B8]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#1E2D42] pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        onPlayTone('confirm');
                        onSelectProject(project.slug);
                      }}
                      className="retro-btn inline-flex min-h-[40px] items-center gap-1.5 border-[#39FF88] bg-[#39FF88]/15 px-4 py-2 font-display text-xs font-bold text-[#39FF88] hover:bg-[#39FF88] hover:text-[#060A0F] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onPlayTone('click')}
                        className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs text-[#A5B8CC] transition-colors hover:text-[#22D3EE] whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub Repo
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-[#64748B] whitespace-nowrap shrink-0">
                        Repo Not Published
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Existing Digital Design & RTL Modules */}
      {moduleProjects.length > 0 && (
        <div>
          <h3 className="mb-4 font-display text-xs font-bold tracking-wide text-[#CBD5E1]">
            Additional Digital Logic &amp; Peripheral Modules
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moduleProjects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between retro-window retro-window-hover p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#22D3EE]">
                      {project.category}
                    </span>
                    <StatusDisplay status={project.status} />
                  </div>

                  <h4 className="mt-2 font-display text-sm font-bold text-[#F8FAFC]">
                    {project.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {project.shortDescription}
                  </p>

                  <p className="mt-3 font-mono text-xs text-[#64748B]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-[#1E2D42] pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      onPlayTone('confirm');
                      onSelectProject(project.slug);
                    }}
                    className="inline-flex items-center gap-1 font-display text-xs font-bold text-[#39FF88] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    View Project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#A5B8CC] hover:text-[#22D3EE] whitespace-nowrap"
                    >
                      GitHub
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#64748B] whitespace-nowrap">
                      Local Only
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {featuredProjects.length === 0 && moduleProjects.length === 0 && (
        <div className="retro-window p-8 text-center">
          <p className="font-mono text-sm text-[#94A3B8]">
            No projects match the selected category and status filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('All');
              setStatusFilter('All');
            }}
            className="retro-btn mt-4 border-[#39FF88] px-4 py-2 font-display text-xs font-bold text-[#39FF88] hover:bg-[#39FF88] hover:text-[#060A0F] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
