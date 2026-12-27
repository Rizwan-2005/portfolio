import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ExternalLink, Github, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#05070B]/85 p-4 backdrop-blur-lg sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative my-auto max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#398BFF]/30 p-6 sm:p-9"
          >
            <div className="specular-line absolute inset-x-8 top-0 h-px" aria-hidden="true" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A9DCFF]">
                  <span className="text-[#398BFF]">PROJECT {project.index}</span>
                  <span className="text-[#AAB4C2]/40">•</span>
                  <span>{project.year}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 font-display text-2xl font-semibold leading-tight text-[#F5F7FA] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-[#A3ADBA]">{project.category}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#AAB4C2]/20 bg-[#11151D] text-[#A3ADBA] transition-colors hover:border-[#398BFF]/50 hover:text-[#F5F7FA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-[#AAB4C2]/12 bg-[#090B10]/70 p-3.5"
                >
                  <span className="block font-display text-lg font-semibold text-[#A9DCFF] sm:text-xl">
                    {metric.value}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-[#A3ADBA]">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Overview */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#AAB4C2]">
                Project Overview
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D5DCE6] sm:text-[0.95rem]">
                {project.description}
              </p>
            </div>

            {/* Pipeline Architecture */}
            <div className="mt-7">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#AAB4C2]">
                Engineering Pipeline
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.architecture.map((step, i) => (
                  <div
                    key={step.stage}
                    className="rounded-2xl border border-[#AAB4C2]/12 bg-[#11151D]/75 p-4"
                  >
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#398BFF]">
                      <span>0{i + 1}</span>
                      <ArrowRight className="h-3 w-3" />
                      <span className="text-[#A9DCFF]">{step.stage}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A3ADBA]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Optional Multi-Role Breakdown (localEpower) */}
            {project.roleFeatures && project.roleFeatures.length > 0 && (
              <div className="mt-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#AAB4C2]">
                  Multi-Role Architecture
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.roleFeatures.map((rf) => (
                    <div
                      key={rf.role}
                      className="rounded-2xl border border-[#AAB4C2]/12 bg-[#090B10]/65 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-tech text-sm font-semibold text-[#F5F7FA]">
                          {rf.role}
                        </span>
                        {rf.note && (
                          <span className="rounded-md border border-[#398BFF]/30 bg-[#398BFF]/12 px-2 py-0.5 font-mono text-[9.5px] text-[#A9DCFF]">
                            {rf.note}
                          </span>
                        )}
                      </div>
                      <ul className="mt-2.5 space-y-1.5">
                        {rf.items.map((entry) => (
                          <li key={entry} className="text-xs leading-relaxed text-[#A3ADBA]">
                            • {entry}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            <div className="mt-7">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#AAB4C2]">
                Key Achievements
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.achievements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#D5DCE6]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#398BFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div className="mt-7">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#AAB4C2]">
                Technologies Used
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#398BFF]/25 bg-[#398BFF]/10 px-3 py-1.5 font-mono text-xs text-[#A9DCFF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* External Links (honest handling when absent) */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#AAB4C2]/12 pt-5">
              {project.githubUrl || project.liveUrl ? (
                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#AAB4C2]/25 bg-[#181E28] px-4 py-2 font-mono text-xs text-[#F5F7FA] hover:border-[#398BFF]"
                    >
                      <Github className="h-4 w-4" />
                      GitHub Repository
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#398BFF] px-4 py-2 font-mono text-xs text-[#F5F7FA] hover:bg-[#4B97FF]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              ) : (
                <div className="flex items-start gap-2 text-xs text-[#A3ADBA]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#398BFF]" />
                  <span>
                    Public GitHub and Live Demo URLs were not supplied yet. No placeholder links
                    are displayed.
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#AAB4C2]/20 bg-[#181E28] px-5 py-2 font-mono text-xs uppercase tracking-wider text-[#F5F7FA] transition-colors hover:border-[#398BFF]/50"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
