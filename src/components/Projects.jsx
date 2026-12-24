import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Database, Github, Globe, Server } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData.js';

function ProjectVisualAccent({ projectId }) {
  if (projectId === 'ping-watch') {
    const bars = [0.65, 0.9, 0.8, 0.95, 0.72, 1, 0.88, 0.92, 0.52, 0.94, 0.98, 0.85, 0.96, 1];
    return (
      <div
        aria-hidden="true"
        className="mt-5 flex h-12 items-end gap-1.5 rounded-xl border border-border-subtle/70 bg-onyx/70 px-3.5 py-2.5"
      >
        {bars.map((height, idx) => (
          <span
            key={idx}
            style={{ height: `${Math.round(height * 100)}%` }}
            className={`w-full rounded-[2px] transition-colors duration-300 ${
              idx === 8
                ? 'bg-accent group-hover:bg-accent'
                : 'bg-ash/30 group-hover:bg-ash/55'
            }`}
          />
        ))}
      </div>
    );
  }

  if (projectId === 'shri-siddh-hotel') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 grid h-12 grid-cols-12 gap-1.5 rounded-xl border border-border-subtle/70 bg-onyx/70 p-2.5"
      >
        <div className="col-span-5 rounded-md border border-border-subtle/70 bg-surface transition-colors duration-300 group-hover:border-accent/45" />
        <div className="col-span-4 rounded-md bg-ash/15" />
        <div className="col-span-3 flex flex-col gap-1.5">
          <div className="h-1/2 rounded-sm bg-accent/45" />
          <div className="h-1/2 rounded-sm bg-ash/20" />
        </div>
      </div>
    );
  }

  if (projectId === 'appointment-booking-backend') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 flex h-12 items-center justify-between gap-2 rounded-xl border border-border-subtle/70 bg-onyx/70 px-3.5 font-mono text-[10px] text-ash/85"
      >
        <span className="inline-flex items-center gap-1.5">
          <Server className="h-3.5 w-3.5 text-accent" />
          <span>POST /api/bookings</span>
        </span>
        <span className="rounded border border-border-subtle bg-surface px-2 py-0.5 text-dust">
          201 OK
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-5 flex h-12 items-center justify-between gap-2 rounded-xl border border-border-subtle/70 bg-onyx/70 px-3.5 font-mono text-[10px] text-ash/85"
    >
      <span className="inline-flex items-center gap-1.5">
        <Database className="h-3.5 w-3.5 text-accent" />
        <span>Job &rarr; Scene &rarr; RenderAsset</span>
      </span>
      <span className="rounded border border-border-subtle bg-surface px-2 py-0.5 text-dust">
        Prisma
      </span>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.projects-header', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.project-card', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 82%',
            once: true,
          },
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
      id="work"
      ref={sectionRef}
      tabIndex={-1}
      className="border-t border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="projects-header mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            02 / Selected Work
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-dust sm:text-4xl">
            Featured Projects
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ash sm:text-right">
          Production-minded web applications, API servers, and relational schemas engineered for
          speed and maintainability.
        </p>
      </div>

      <div className="projects-grid grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="project-card group relative flex flex-col rounded-card border border-border-subtle bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-accent sm:p-7"
          >
            {/* Top metadata & action links */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ash/80">
                <span className="text-accent">{project.index}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {project.showLiveDemo && project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo for ${project.title}`}
                    title="Live Demo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-onyx text-ash transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-dust"
                  >
                    <Globe className="h-4 w-4" />
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub repository for ${project.title}`}
                  title="GitHub"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-onyx text-ash transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-dust"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-dust transition-colors duration-200 group-hover:text-white sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-ash">{project.description}</p>

            {/* Minimal visual motif */}
            <ProjectVisualAccent projectId={project.id} />

            {/* Bottom tags & links */}
            <div className="mt-auto pt-6">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-border-subtle bg-onyx px-2.5 py-1 font-mono text-[11px] text-ash transition-colors duration-200 group-hover:border-ash/35 group-hover:text-dust"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border-subtle/70 pt-4 font-mono text-xs text-ash/80">
                <span>{project.accentMetric}</span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-dust transition-colors duration-200 hover:text-accent"
                >
                  <span>{project.showLiveDemo ? 'View Source' : 'Explore API'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
