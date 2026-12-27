import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { AnalyticsVisual, LocalePowerVisual, MedicalAIVisual } from './ProjectVisuals';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[#AAB4C2]/10 bg-[#0B0E15] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-[540px] w-[540px] rounded-full bg-[#398BFF]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="03"
          eyebrow="Featured Work"
          title="Things I've Engineered."
          italicWord="Engineered."
          description="Selected full-stack, deep learning, and data analytics engineering work — presented with interactive conceptual visualizations and verified details."
        />

        <div className="mt-14 space-y-12 lg:space-y-16">
          {PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel glass-panel-hover relative overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:p-10"
              >
                <div className="specular-line absolute inset-x-10 top-0 h-px" aria-hidden="true" />

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Visual Preview Panel */}
                  <div
                    className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    {project.visualType === 'medical-ai' ? (
                      <MedicalAIVisual />
                    ) : project.visualType === 'marketplace' ? (
                      <LocalePowerVisual />
                    ) : (
                      <AnalyticsVisual />
                    )}
                  </div>

                  {/* Narrative & Details */}
                  <div
                    className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                      <span className="rounded-md border border-[#398BFF]/35 bg-[#398BFF]/15 px-2.5 py-1 text-[#A9DCFF]">
                        Project {project.index}
                      </span>
                      <span className="text-[#AAB4C2]">{project.year}</span>
                      <span className="text-[#AAB4C2]/30">•</span>
                      <span className="text-[#A3ADBA]">{project.category}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-[#F5F7FA] sm:text-[1.85rem]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#A3ADBA] sm:text-[0.98rem]">
                      {project.summary}
                    </p>

                    {project.highlight && (
                      <p className="mt-3 rounded-xl border border-[#398BFF]/20 bg-[#398BFF]/8 px-3.5 py-2.5 text-xs leading-relaxed text-[#CFE4FF]">
                        {project.highlight}
                      </p>
                    )}

                    {/* Metrics Ribbon */}
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-[#AAB4C2]/12 bg-[#090B10]/65 px-3 py-2.5"
                        >
                          <span className="block font-display text-base font-semibold text-[#A9DCFF] sm:text-lg">
                            {metric.value}
                          </span>
                          <span className="block font-mono text-[9.5px] uppercase tracking-wider text-[#A3ADBA]">
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Top Achievements */}
                    <ul className="mt-6 space-y-2">
                      {project.achievements.slice(0, 4).map((ach) => (
                        <li
                          key={ach}
                          className="flex items-start gap-2.5 text-sm text-[#D5DCE6]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#398BFF]" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Chips */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#AAB4C2]/16 bg-[#181E28]/80 px-2.5 py-1 font-mono text-[11px] text-[#E4E9F1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="group inline-flex items-center gap-2 rounded-xl bg-[#398BFF] px-5 py-3 font-tech text-sm font-medium text-[#F5F7FA] shadow-blueSubtle transition-all hover:bg-[#4B97FF] active:scale-[0.98]"
                      >
                        View Details
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[#AAB4C2]/22 bg-[#181E28]/80 px-4 py-3 font-mono text-xs text-[#F5F7FA] hover:border-[#398BFF]/55"
                        >
                          <Github className="h-4 w-4" />
                          GitHub
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[#AAB4C2]/22 bg-[#181E28]/80 px-4 py-3 font-mono text-xs text-[#F5F7FA] hover:border-[#398BFF]/55"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      )}

                      {!project.githubUrl && !project.liveUrl && (
                        <span className="font-mono text-[11px] text-[#A3ADBA]/75">
                          Repository &amp; demo links pending upload
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
