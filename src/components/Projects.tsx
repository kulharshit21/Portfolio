import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { useGSAP, gsap } from '../lib/gsapSetup';
import { portfolioProjects, type PortfolioProject } from '../lib/projectsData';
import { cn, sectionParallaxBg, sectionShell, motionEase } from '../lib/utils';
import { bindSectionHeadingReveal, bindSectionParallax } from '../lib/sectionGsap';

const accentStyles: Record<PortfolioProject['accent'], string> = {
  cyan: 'from-cyan-400/25 via-sky-400/10 to-transparent text-cyan-200 border-cyan-300/25',
  blue: 'from-blue-400/25 via-indigo-400/10 to-transparent text-blue-200 border-blue-300/25',
  amber: 'from-amber-300/25 via-orange-400/10 to-transparent text-amber-100 border-amber-300/25',
  violet: 'from-violet-400/25 via-fuchsia-400/10 to-transparent text-violet-200 border-violet-300/25',
  rose: 'from-rose-400/25 via-pink-400/10 to-transparent text-rose-200 border-rose-300/25',
  emerald: 'from-emerald-400/25 via-teal-400/10 to-transparent text-emerald-200 border-emerald-300/25',
};

function SystemMap({ project }: { project: PortfolioProject }) {
  return (
    <div
      className={cn(
        'relative h-36 overflow-hidden border-b bg-gradient-to-br md:h-40',
        accentStyles[project.accent]
      )}
      aria-hidden
    >
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
        system / {String(project.id).padStart(2, '0')}
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-center gap-2">
        {project.technologies.slice(0, 4).map((technology, index) => (
          <React.Fragment key={technology}>
            <span className="rounded-md border border-current/30 bg-bg/70 px-2 py-1 font-mono text-[9px] uppercase tracking-wide backdrop-blur-sm sm:text-[10px]">
              {technology}
            </span>
            {index < Math.min(project.technologies.length, 4) - 1 ? (
              <span className="h-px min-w-2 flex-1 bg-current/35" />
            ) : null}
          </React.Fragment>
        ))}
      </div>
      <div className="absolute right-5 top-5 size-12 rounded-full border border-current/30">
        <span className="absolute inset-2 rounded-full border border-current/30" />
        <span className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current shadow-[0_0_18px_currentColor]" />
      </div>
    </div>
  );
}

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [openCaseStudyId, setOpenCaseStudyId] = useState<number | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const section = sectionRef.current;
      bindSectionParallax(section);
      bindSectionHeadingReveal(section);
      gsap.from(section.querySelectorAll('.project-card'), {
        y: 56,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 72%', once: true },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={cn('projects-section relative overflow-hidden', sectionShell)}
    >
      <div className={sectionParallaxBg} aria-hidden />
      <div className="relative z-10 container mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <header className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-accent-2">
              01 / selected systems
            </p>
            <h2 className="section-heading max-w-3xl font-display text-4xl font-normal leading-tight md:text-6xl">
              Proof, not buzzwords.
            </h2>
          </div>
          <p className="max-w-md font-dm text-sm leading-relaxed text-muted md:text-right md:text-base">
            Six projects selected for engineering depth, measurable outcomes, and public evidence.
          </p>
        </header>

        <div className="grid gap-5 lg:grid-cols-2">
          {portfolioProjects.map((project) => {
            const caseOpen = openCaseStudyId === project.id;
            return (
              <article
                key={project.id}
                className={cn(
                  'project-card group overflow-hidden rounded-2xl border border-border/90 bg-surface/85 shadow-[0_24px_80px_rgba(0,0,0,.24)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1',
                  project.featured && 'lg:min-h-[610px]'
                )}
              >
                <SystemMap project={project} />
                <div className="flex h-[calc(100%-9rem)] flex-col p-5 sm:p-6 md:h-[calc(100%-10rem)]">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {project.period} · {project.eyebrow}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-normal text-foreground md:text-3xl">
                        {project.title}
                      </h3>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-xl font-medium text-accent-2 md:text-2xl">
                        {project.metric}
                      </p>
                      <p className="max-w-28 text-[10px] leading-tight text-muted">
                        {project.metricLabel}
                      </p>
                    </div>
                  </div>

                  <p className="font-dm text-sm leading-relaxed text-foreground/85 md:text-[15px]">
                    {project.description}
                  </p>
                  <p className="mt-3 border-l border-accent-2/60 pl-3 font-dm text-sm leading-relaxed text-accent-2/90">
                    {project.outcome}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.typeBadges.map((badge) => (
                      <span
                        key={badge.label}
                        className="rounded-full border border-border bg-bg/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-muted"
                      >
                        {badge.label}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-border/70 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenCaseStudyId((current) =>
                          current === project.id ? null : project.id
                        )
                      }
                      className="flex w-full items-center justify-between gap-3 text-left font-mono text-xs text-foreground transition-colors hover:text-accent-2"
                      aria-expanded={caseOpen}
                      aria-controls={`case-study-${project.id}`}
                    >
                      <span>Read the engineering brief</span>
                      <ChevronDown
                        className={cn('h-4 w-4 transition-transform', caseOpen && 'rotate-180')}
                        aria-hidden
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {caseOpen ? (
                        <motion.dl
                          id={`case-study-${project.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: motionEase }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 grid gap-3 rounded-xl border border-border/70 bg-bg/45 p-4 text-xs leading-relaxed text-muted sm:grid-cols-2">
                            <div><dt className="mb-1 font-mono text-foreground">Problem</dt><dd>{project.caseStudy.problem}</dd></div>
                            <div><dt className="mb-1 font-mono text-foreground">My work</dt><dd>{project.caseStudy.role}</dd></div>
                            <div><dt className="mb-1 font-mono text-foreground">Stack</dt><dd>{project.caseStudy.stack}</dd></div>
                            <div><dt className="mb-1 font-mono text-foreground">Result</dt><dd>{project.caseStudy.result}</dd></div>
                          </div>
                        </motion.dl>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-4 pt-6 font-mono text-xs">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-accent-2 transition-colors hover:text-foreground"
                    >
                      <Github className="h-4 w-4" aria-hidden />
                      Source & proof
                    </a>
                    {project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-accent-2 transition-colors hover:text-foreground"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                        Live demo
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
