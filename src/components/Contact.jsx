import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const announcerRef = useRef(null);

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  // GSAP ScrollTrigger reveal
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.contact-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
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

  // Synchronize native :user-invalid with aria-invalid, aria-describedby, and polite live region
  useEffect(() => {
    const form = formRef.current;
    if (!form) return undefined;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();
    let announceTimer;
    let announcedField;

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const spokenText = (node) => {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy
        .querySelectorAll('[role="img"][aria-label]')
        .forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
      return copy.textContent.replace(/\s+/g, ' ').trim();
    };

    const announceError = (el) => {
      const error = document.getElementById(el.dataset.error);
      if (!error || !announcerRef.current) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
      clearTimeout(announceTimer);
      announcerRef.current.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = label + spokenText(error);
        }
      }, 500);
    };

    const isFieldInvalid = (el) => {
      if (supportsUserInvalid) return el.matches(':user-invalid');
      return el.classList.contains('user-invalid-fallback');
    };

    const syncAria = (el, announce = false) => {
      if (!el.matches?.('input, textarea')) return;
      const invalid = isFieldInvalid(el);
      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el && announcerRef.current) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = '';
        }
      }
    };

    const updateFallback = (el) => {
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    };

    // Start every field explicitly at aria-invalid="false"
    form.querySelectorAll('input, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const onBlur = (e) => {
      const el = e.target;
      if (!el.matches?.('input, textarea')) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        if (state.hasInteracted) updateFallback(el);
      }
      syncAria(el, true);
    };

    const onInput = (e) => {
      const el = e.target;
      if (!el.matches?.('input, textarea')) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        if (state.hasBlurred) updateFallback(el);
      }
      syncAria(el, false);
    };

    const onInvalid = (e) => {
      const el = e.target;
      if (!el.matches?.('input, textarea')) return;
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        updateFallback(el);
      }
      announced.add(el);
      syncAria(el, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, [submitted]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = PROFILE.email;
      temp.setAttribute('readonly', '');
      temp.className = 'visually-hidden';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
    }
    setTimeout(() => setCopied(false), 2200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      tabIndex={-1}
      className="border-t border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div aria-live="polite" ref={announcerRef} className="visually-hidden" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Direct contact info */}
        <div className="contact-reveal lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            04 / Get in Touch
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-dust sm:text-4xl">
            Let&apos;s build something reliable.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ash sm:text-base">
            Open to full-stack developer roles, internships, and collaborative builds.
          </p>

          <ul className="mt-10 flex flex-col gap-3">
            {/* Email with click-to-copy */}
            <li>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex w-full items-center justify-between gap-4 rounded-card border border-border-subtle bg-surface px-4 py-3.5 text-left transition-colors duration-200 hover:border-accent"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-onyx text-ash transition-colors group-hover:text-accent">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                      Email (click to copy)
                    </span>
                    <span className="block truncate text-sm font-medium text-dust">
                      {PROFILE.email}
                    </span>
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-subtle bg-onyx px-2.5 py-1 font-mono text-[11px] text-ash transition-colors group-hover:border-accent/60 group-hover:text-dust">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>
            </li>

            {/* Phone */}
            <li>
              <a
                href={PROFILE.phoneHref}
                className="group flex items-center gap-3 rounded-card border border-border-subtle bg-surface px-4 py-3.5 transition-colors duration-200 hover:border-accent"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-onyx text-ash transition-colors group-hover:text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                    Phone
                  </span>
                  <span className="block truncate text-sm font-medium text-dust">
                    {PROFILE.phone}
                  </span>
                </span>
              </a>
            </li>

            {/* GitHub */}
            <li>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-card border border-border-subtle bg-surface px-4 py-3.5 transition-colors duration-200 hover:border-accent"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-onyx text-ash transition-colors group-hover:text-accent">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                    GitHub
                  </span>
                  <span className="block truncate text-sm font-medium text-dust">
                    {PROFILE.githubLabel}
                  </span>
                </span>
              </a>
            </li>

            {/* LinkedIn placeholder */}
            <li>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-card border border-border-subtle bg-surface px-4 py-3.5 transition-colors duration-200 hover:border-accent"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-onyx text-ash transition-colors group-hover:text-accent">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                    LinkedIn
                  </span>
                  <span className="block truncate text-sm font-medium text-dust">
                    {PROFILE.linkedinLabel}
                  </span>
                </span>
              </a>
            </li>

            {/* Location */}
            <li>
              <div className="flex items-center gap-3 rounded-card border border-border-subtle bg-surface px-4 py-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-onyx text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ash/70">
                    Location
                  </span>
                  <span className="block text-sm font-medium text-dust">{PROFILE.location}</span>
                </span>
              </div>
            </li>
          </ul>
        </div>

        {/* Right: Contact form */}
        <div className="contact-reveal lg:col-span-7">
          <div className="rounded-card border border-border-subtle bg-surface p-6 shadow-card sm:p-8">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[340px] flex-col items-center justify-center text-center"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/40 bg-onyx text-accent">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-dust">Message received</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ash">
                  Thanks for reaching out! Your message has been validated locally. You can also
                  email me directly at{' '}
                  <span className="font-mono text-dust">{PROFILE.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 inline-flex items-center rounded-xl border border-border-subtle bg-onyx px-5 py-2.5 text-sm font-medium text-dust transition-colors hover:border-accent"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-dust">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    data-error="contact-name-error"
                    className="field-control mt-2 w-full rounded-xl border border-border-subtle bg-onyx px-4 py-3 text-sm text-dust placeholder:text-ash/45 transition-colors duration-200 focus:border-accent focus:outline-none"
                  />
                  <div
                    id="contact-name-error"
                    className="field-error mt-2 items-center gap-1.5 text-xs text-accent"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" role="img" aria-label="Error" />
                    <span>Enter your name (at least 2 characters).</span>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-dust">
                    Email
                  </label>
                  <span id="contact-email-hint" className="mt-0.5 block text-xs text-ash/65">
                    Format: you@example.com
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-describedby="contact-email-hint"
                    data-error="contact-email-error"
                    className="field-control mt-2 w-full rounded-xl border border-border-subtle bg-onyx px-4 py-3 text-sm text-dust placeholder:text-ash/45 transition-colors duration-200 focus:border-accent focus:outline-none"
                  />
                  <div
                    id="contact-email-error"
                    className="field-error mt-2 items-center gap-1.5 text-xs text-accent"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" role="img" aria-label="Error" />
                    <span>Enter an email address in the format you@example.com.</span>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-dust">
                    Message
                  </label>
                  <span id="contact-message-hint" className="mt-0.5 block text-xs text-ash/65">
                    Share a brief note about the role or project (at least 10 characters).
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    rows={5}
                    placeholder="Tell me about what you're building..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-describedby="contact-message-hint"
                    data-error="contact-message-error"
                    className="field-control mt-2 w-full resize-y rounded-xl border border-border-subtle bg-onyx px-4 py-3 text-sm text-dust placeholder:text-ash/45 transition-colors duration-200 focus:border-accent focus:outline-none"
                  />
                  <div
                    id="contact-message-error"
                    className="field-error mt-2 items-center gap-1.5 text-xs text-accent"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" role="img" aria-label="Error" />
                    <span>Enter a message with at least 10 characters.</span>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-dust transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover sm:w-auto"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
