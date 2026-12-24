import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Database, Layers, ServerCog, Sparkles } from 'lucide-react';
import { TECH_STACK } from '../data/portfolioData.js';

const CATEGORY_ICONS = {
  frontend: Layers,
  backend: ServerCog,
  database: Database,
  tools: Sparkles,
};

export default function TechStack() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.stack-header', {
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

        gsap.from('.stack-card', {
          y: 28,
          opacity: 0,
          duration: 0.68,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.stack-grid',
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
      id="stack"
      ref={sectionRef}
      tabIndex={-1}
      className="border-t border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="stack-header mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            03 / Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-dust sm:text-4xl">
            Tech Stack
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ash sm:text-right">
          A focused toolkit across modern frontend engineering, API design, databases, and smooth
          UI motion.
        </p>
      </div>

      <div className="stack-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TECH_STACK.map((group) => {
          const Icon = CATEGORY_ICONS[group.id] || Layers;
          return (
            <div
              key={group.id}
              className="stack-card group flex flex-col rounded-card border border-border-subtle bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/70"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-onyx text-ash transition-colors duration-200 group-hover:border-accent/60 group-hover:text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] text-ash/65">
                  {String(group.skills.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-dust">
                {group.category}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ash/80">{group.description}</p>

              <ul className="mt-5 flex flex-col gap-2 border-t border-border-subtle/70 pt-4">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between rounded-lg border border-transparent bg-onyx/65 px-3 py-2 font-mono text-xs text-dust transition-colors duration-200 group-hover:border-border-subtle"
                  >
                    <span>{skill}</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-ash/35 transition-colors duration-200 group-hover:bg-accent"
                    />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
