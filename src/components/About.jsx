import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import { ABOUT, PROFILE } from '../data/portfolioData.js';

const DETAIL_ICONS = {
  name: User,
  location: MapPin,
  experience: Briefcase,
  education: GraduationCap,
  focus: Code2,
  availability: Sparkles,
};

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-header', {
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

        gsap.from('.about-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-grid',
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
      id="about"
      ref={sectionRef}
      tabIndex={-1}
      className="border-t border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="about-header mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {ABOUT.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-dust sm:text-4xl">
            {ABOUT.heading}
          </h2>
        </div>

        <a
          href={PROFILE.resumeUrl}
          download={PROFILE.resumeFilename}
          className="group inline-flex w-fit items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-xs font-medium text-dust transition-colors duration-200 hover:border-accent"
        >
          <Download className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Download Resume (PDF)</span>
        </a>
      </div>

      <div className="about-grid grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Bio + Experience */}
        <div className="about-reveal flex flex-col gap-6 lg:col-span-7">
          <div className="rounded-card border border-border-subtle bg-surface p-6 sm:p-8">
            <div className="space-y-4 text-sm leading-relaxed text-ash sm:text-base">
              {ABOUT.bio.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-dust/90' : 'text-ash'}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="rounded-card border border-border-subtle bg-surface p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-border-subtle/70 pb-4">
              <h3 className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-dust">
                <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Experience</span>
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                Work History
              </span>
            </div>

            {ABOUT.experience.map((job) => (
              <div key={`${job.company}-${job.role}`} className="mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="text-base font-semibold text-dust">{job.role}</h4>
                    <p className="text-sm text-ash">{job.company}</p>
                  </div>
                  <span className="rounded-lg border border-border-subtle bg-onyx px-2.5 py-1 font-mono text-[11px] text-dust">
                    {job.duration}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ash">
                  {job.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Personal Details + Education */}
        <div className="about-reveal flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-card border border-border-subtle bg-surface p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-border-subtle/70 pb-4">
              <h3 className="text-sm font-semibold tracking-wide text-dust">Personal Details</h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                Profile Sheet
              </span>
            </div>

            <dl className="mt-4 divide-y divide-border-subtle/60">
              {ABOUT.details.map((detail) => {
                const Icon = DETAIL_ICONS[detail.id] || User;
                return (
                  <div
                    key={detail.id}
                    className="flex items-start gap-3.5 py-3 first:pt-1 last:pb-1"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-onyx text-ash">
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                        {detail.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-dust">{detail.value}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Education */}
          <div className="rounded-card border border-border-subtle bg-surface p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-border-subtle/70 pb-4">
              <h3 className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-dust">
                <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Education</span>
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                Academics
              </span>
            </div>

            <ul className="mt-4 divide-y divide-border-subtle/60">
              {ABOUT.education.map((edu, index) => (
                <li key={index} className="py-3 first:pt-1 last:pb-1">
                  <p className="text-sm font-medium text-dust">{edu.degree}</p>
                  <p className="mt-0.5 text-xs text-ash/80">{edu.institution}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
