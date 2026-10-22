import React, { useRef } from 'react';
import { BrainCircuit, CloudCog, DatabaseZap, PanelsTopLeft } from 'lucide-react';
import { useGSAP, gsap } from '../lib/gsapSetup';
import { cn, sectionParallaxBg, sectionShell } from '../lib/utils';
import { bindSectionHeadingReveal, bindSectionParallax } from '../lib/sectionGsap';

const capabilities = [
  {
    title: 'Applied AI & research',
    summary: 'Models with evaluation, uncertainty, and documented limitations—not notebook-only demos.',
    skills: ['PyTorch', 'XGBoost', 'Computer Vision', 'Causal ML', 'RAG', 'LoRA / PEFT'],
    Icon: BrainCircuit,
  },
  {
    title: 'Data & streaming systems',
    summary: 'Pipelines that move from raw events and files to features, analytics, and decisions.',
    skills: ['Kafka', 'PySpark', 'Bytewax', 'Pandas', 'PyArrow', 'Delta Lake'],
    Icon: DatabaseZap,
  },
  {
    title: 'Backend & product',
    summary: 'Typed APIs and interfaces that make complex systems usable and inspectable.',
    skills: ['FastAPI', 'Python', 'TypeScript', 'React', 'Next.js', 'PostgreSQL'],
    Icon: PanelsTopLeft,
  },
  {
    title: 'Cloud & operations',
    summary: 'Reproducible deployments with model tracking, observability, and secure data access.',
    skills: ['AWS', 'Azure', 'Docker', 'MLflow', 'Redis', 'CI/CD'],
    Icon: CloudCog,
  },
] as const;

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const section = sectionRef.current;
      bindSectionParallax(section);
      bindSectionHeadingReveal(section);
      gsap.from(section.querySelectorAll('.capability-card'), {
        y: 32,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 76%', once: true },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="skills" className={cn('relative overflow-hidden', sectionShell)}>
      <div className={sectionParallaxBg} aria-hidden />
      <div className="relative z-10 container mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <header className="mb-10 max-w-4xl md:mb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-accent-2">00 / capabilities</p>
          <h2 className="section-heading font-display text-4xl font-normal leading-tight md:text-6xl">
            Built across the stack.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            A focused toolkit shaped by shipped systems, research experiments, and operational constraints.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {capabilities.map(({ title, summary, skills, Icon }, index) => (
            <article key={title} className="capability-card group rounded-2xl border border-border/80 bg-surface/65 p-5 transition-colors hover:border-accent-2/35 hover:bg-surface md:p-7">
              <div className="mb-6 flex items-start justify-between gap-4">
                <Icon className="h-7 w-7 text-accent-2" strokeWidth={1.5} aria-hidden />
                <span className="font-mono text-[10px] text-muted/60">0{index + 1}</span>
              </div>
              <h3 className="font-display text-2xl text-foreground">{title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
                {skills.map((skill) => (
                  <li key={skill} className="rounded-md border border-border bg-bg/55 px-2.5 py-1.5 font-mono text-[11px] text-foreground/80">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
