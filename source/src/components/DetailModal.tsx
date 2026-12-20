import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { KEY_PROJECTS } from '../data/portfolioData';

interface DetailModalProps {
  activeProjectId: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function DetailModal({
  activeProjectId,
  onClose,
  onNavigate,
}: DetailModalProps) {
  useEffect(() => {
    if (!activeProjectId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProjectId, onClose]);

  if (!activeProjectId) return null;

  const idx = KEY_PROJECTS.findIndex((p) => p.id === activeProjectId);
  if (idx === -1) return null;

  const project = KEY_PROJECTS[idx];
  const prevProject = KEY_PROJECTS[(idx - 1 + KEY_PROJECTS.length) % KEY_PROJECTS.length];
  const nextProject = KEY_PROJECTS[(idx + 1) % KEY_PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0D1119] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#94A3B8]">
              <span>Project {project.index}</span>
              {project.metricLabel && (
                <>
                  <span className="mx-2 text-white/25">·</span>
                  <span className="text-[#E11D48]">{project.metricLabel}</span>
                </>
              )}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              {project.name}
            </h3>
            <p className="mt-2 font-mono text-xs text-[#94A3B8]">{project.stack}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg border border-white/12 p-2 text-[#CBD5E1] transition-colors hover:bg-white/8 hover:text-white shrink-0 focus-visible:outline-2 focus-visible:outline-[#E11D48]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">
          {project.summary}
        </p>

        <div className="mt-6 border-t border-white/10 pt-5">
          <h4 className="font-display text-sm font-semibold text-white mb-3">
            Implementation Highlights
          </h4>
          <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
            {project.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E11D48] shrink-0"
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate(prevProject.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:bg-white/8 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E11D48]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextProject.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:bg-white/8 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E11D48]"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#BE123C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              >
                <span>{project.demoLabel ?? 'Live Demo'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && !project.demoUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#BE123C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              >
                <span>View on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
