import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, FileText, Github, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function Hero() {
  const sectionRef = useRef(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 24,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.09,
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-portrait', {
          y: 24,
          opacity: 0,
          duration: 0.9,
          delay: 0.22,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      tabIndex={-1}
      className="relative flex min-h-[calc(100vh-5rem)] items-center py-14 sm:py-20 lg:py-24"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column */}
        <div className="lg:col-span-7">
          {/* Status Pill */}
          <div className="hero-stagger mb-7 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface/90 px-4 py-1.5 text-xs font-medium tracking-wide text-ash">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-accent" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>{PROFILE.status}</span>
          </div>

          {/* Headline */}
          <h1 className="hero-stagger text-balance text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-dust sm:text-5xl lg:text-[3.5rem]">
            Building fast, scalable web applications with the{' '}
            <span className="relative whitespace-nowrap text-dust">
              MERN stack
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-accent/80"
              />
            </span>
            .
          </h1>

          {/* Subtitle */}
          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-ash sm:text-lg">
            I&apos;m {PROFILE.name}, a full-stack engineer crafting responsive React interfaces and
            reliable Node.js, Express, and MongoDB backends built for real-world scale.
          </p>

          {/* CTAs */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-xl bg-dust px-6 py-3.5 text-sm font-semibold text-onyx transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-accent"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-ash/40 bg-transparent px-5 py-3.5 text-sm font-medium text-dust transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface hover:text-dust"
            >
              <Github className="h-4 w-4 text-ash transition-colors duration-200 group-hover:text-accent" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-3.5 text-sm font-medium text-ash transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-dust"
            >
              <FileText className="h-4 w-4 text-ash transition-colors duration-200 group-hover:text-accent" />
              <span>Resume</span>
            </a>
          </div>

          {/* Minimal metadata line */}
          <div className="hero-stagger mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border-subtle pt-6 font-mono text-xs text-ash/90">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span className="hidden h-3 w-px bg-border-subtle sm:inline-block" aria-hidden="true" />
            <span>React &middot; Node.js &middot; Express &middot; MongoDB</span>
          </div>
        </div>

        {/* Right column: Portrait frame */}
        <div className="hero-portrait flex justify-center lg:col-span-5 lg:justify-end">
          <div className="group relative w-full max-w-[360px] rounded-card border border-border-subtle bg-surface p-3 shadow-card transition-colors duration-300 hover:border-accent/60">
            {/* Inner Onyx framing */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-border-subtle bg-onyx">
              {!imageError ? (
                <img
                  src={PROFILE.profileImage}
                  alt={`Portrait of ${PROFILE.name}`}
                  width={360}
                  height={450}
                  loading="eager"
                  fetchPriority="high"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-[42%_20%] grayscale transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-onyx px-6 text-center">
                  <div
                    aria-hidden="true"
                    className="mb-5 flex h-24 w-24 items-center justify-center rounded-2xl border border-border-subtle bg-surface text-3xl font-extrabold tracking-tight text-dust"
                  >
                    NJ<span className="text-accent">.</span>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ash">
                    {PROFILE.name}
                  </p>
                  <p className="mt-2 max-w-[200px] text-xs leading-relaxed text-ash/65">
                    Add your portrait at <code className="font-mono text-dust">public/profile.jpg</code>
                  </p>
                </div>
              )}

              {/* Subtle bottom vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-onyx/80 via-onyx/25 to-transparent"
              />

              {/* Subtle corner frame ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-ash/40 transition-colors duration-300 group-hover:border-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-ash/40 transition-colors duration-300 group-hover:border-accent"
              />
            </div>

            {/* Frame caption */}
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-ash/80">
              <span>{PROFILE.name}</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Full-Stack Eng.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
