import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useSpring } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, BookOpen, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import HarshitPhoto from '../Harshit Photo.jpg';
import { heroContent } from '../lib/data';
import { motionEase, viewportOnce } from '../lib/utils';
import { lenisScrollToElement, NAV_SCROLL_OFFSET_PX } from '../lib/lenisRoot';

const HeroParticleCanvas = lazy(() =>
  import('./ParticleField').then((module) => ({ default: module.HeroParticleCanvas }))
);

const proofPoints = [
  { value: '750GB', label: 'scientific telemetry pipeline' },
  { value: '<50ms', label: 'real-time fraud scoring' },
  { value: '98,750', label: 'retinal images studied' },
  { value: '2 papers', label: 'published / accepted' },
] as const;

function shouldLoadHeroParticles() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.matchMedia('(max-width: 1023px)').matches) return false;
  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  if (connection?.saveData) return false;
  return connection?.effectiveType !== 'slow-2g' && connection?.effectiveType !== '2g';
}

function TiltPortrait() {
  const rotateX = useSpring(0, { stiffness: 190, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 190, damping: 24 });
  const shadowX = useSpring(0, { stiffness: 190, damping: 24 });
  const shadowY = useSpring(0, { stiffness: 190, damping: 24 });
  const shadow = useMotionTemplate`${shadowX}px ${shadowY}px 60px rgba(74,158,255,.22), 0 28px 80px rgba(0,0,0,.55)`;

  return (
    <motion.div
      className="hero-photo relative mx-auto aspect-[4/5] w-[min(78vw,23rem)] overflow-hidden rounded-[2rem] border border-white/10 bg-surface lg:mx-0"
      style={{ rotateX, rotateY, transformPerspective: 1000, boxShadow: shadow }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        rotateY.set(x * 10);
        rotateX.set(-y * 10);
        shadowX.set(-x * 26);
        shadowY.set(-y * 20);
      }}
      onMouseLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
        shadowX.set(0);
        shadowY.set(0);
      }}
    >
      <img
        src={HarshitPhoto}
        alt={heroContent.portraitAlt}
        className="h-full w-full object-cover object-[center_16%] saturate-[.92]"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-transparent to-transparent" />
      <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-bg/70 p-4 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-2">status</p>
            <p className="mt-1 text-sm font-medium text-foreground">Open to high-impact roles</p>
          </div>
          <span className="relative flex size-3">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex size-3 rounded-full bg-emerald-400" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

const Hero: React.FC = () => {
  const particleMouse = useRef({ x: 0, y: 0 });
  const [particlesOn, setParticlesOn] = useState(false);

  useEffect(() => {
    if (!shouldLoadHeroParticles()) return;
    let cancelled = false;
    const enable = () => !cancelled && setParticlesOn(true);
    const idleId =
      typeof requestIdleCallback !== 'undefined'
        ? requestIdleCallback(enable, { timeout: 2200 })
        : null;
    const timeoutId = idleId == null ? window.setTimeout(enable, 1400) : null;
    return () => {
      cancelled = true;
      if (idleId != null) cancelIdleCallback(idleId);
      if (timeoutId != null) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section
      id="home"
      className="group/hero relative isolate scroll-mt-24 overflow-hidden bg-bg pb-20 pt-10 font-dm text-foreground md:scroll-mt-28 md:pb-28 md:pt-16"
      aria-label="Introduction"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        particleMouse.current = {
          x: rect.width ? ((event.clientX - rect.left) / rect.width) * 2 - 1 : 0,
          y: rect.height ? ((event.clientY - rect.top) / rect.height) * 2 - 1 : 0,
        };
      }}
    >
      {particlesOn ? (
        <Suspense fallback={null}>
          <HeroParticleCanvas mouse={particleMouse} />
        </Suspense>
      ) : null}

      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div className="absolute -left-48 top-20 size-[32rem] rounded-full bg-blue-500/15 blur-[120px]" />
        <div className="absolute -right-40 top-80 size-[30rem] rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="absolute inset-0 opacity-[.16] [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
      </div>

      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent-2 focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to selected work
      </a>

      <div className="relative z-10 container mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[calc(100svh-8rem)] items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(20rem,.8fr)] lg:gap-16">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: motionEase }}
              className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-2 sm:text-xs"
            >
              <span className="h-px w-8 bg-accent-2" />
              {heroContent.eyebrow}
            </motion.div>

            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Harshit Kulkarni / Chennai, India
            </p>
            <h1 className="hero-name max-w-5xl font-display text-[clamp(3rem,7vw,6.6rem)] font-normal leading-[.96] tracking-[-0.035em]">
              {heroContent.headline.split(' ').map((word, index) => (
                <span key={`${word}-${index}`} className="hero-char mr-[.22em] inline-block">
                  {word}
                </span>
              ))}
            </h1>
            <p className="hero-role mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {heroContent.role}
            </p>

            <div className="hero-cta mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => lenisScrollToElement('#projects', { offset: -NAV_SCROLL_OFFSET_PX })}
                className="group inline-flex items-center gap-2 rounded-full bg-accent-2 px-5 py-3 text-sm font-semibold text-bg shadow-[0_12px_36px_rgba(74,158,255,.22)] transition-transform hover:-translate-y-0.5"
              >
                {heroContent.primaryCtaLabel}
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
              </button>
              <a
                href="https://github.com/kulharshit21"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-5 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-accent-2/60 hover:text-accent-2"
              >
                <Github className="h-4 w-4" aria-hidden />
                {heroContent.secondaryCtaLabel}
              </a>
            </div>
          </div>

          <TiltPortrait />
        </div>

        <motion.div
          className="grid overflow-hidden rounded-2xl border border-border/80 bg-surface/60 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: motionEase }}
        >
          {proofPoints.map((point, index) => (
            <div
              key={point.label}
              className="relative p-5 sm:p-6 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-border/70 sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(-n+2)]:border-b lg:[&:not(:last-child)]:border-b-0 lg:[&:not(:last-child)]:border-r"
            >
              <span className="absolute right-4 top-3 font-mono text-[9px] text-muted/50">0{index + 1}</span>
              <p className="font-display text-3xl text-foreground md:text-4xl">{point.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted">{point.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="mt-8 grid gap-8 rounded-3xl border border-border/80 bg-surface/50 p-6 backdrop-blur-md md:mt-12 md:grid-cols-[1.3fr_.7fr] md:p-9"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65, ease: motionEase }}
        >
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">How I work</p>
            <h2 className="max-w-3xl font-display text-3xl leading-tight md:text-4xl">
              Research discipline, product judgement, and engineering that can be inspected.
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted">
              I work across the complete path: framing the problem, building the data layer, training and evaluating models, shipping APIs and interfaces, then documenting what worked—and what did not. My strongest work lives where AI meets dependable software.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-border/70 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div className="space-y-3 text-sm text-foreground/85">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent-2" aria-hidden />Chennai, India</p>
              <a className="flex items-center gap-2 hover:text-accent-2" href="mailto:kulharshit21@gmail.com"><Mail className="h-4 w-4 text-accent-2" aria-hidden />kulharshit21@gmail.com</a>
              <p className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-accent-2" aria-hidden />IEEE published · HCSET 2026 accepted</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/harshit-kulkarni-4a6554276" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-xs text-accent-2 hover:text-foreground"><Linkedin className="h-4 w-4" />LinkedIn <ArrowUpRight className="h-3 w-3" /></a>
              <a href="https://scholar.google.com/citations?user=vNAKXr8AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-xs text-accent-2 hover:text-foreground">Scholar <ArrowUpRight className="h-3 w-3" /></a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
