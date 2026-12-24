import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-onyx">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-ash sm:flex-row sm:px-8 lg:px-10">
        <p className="font-mono">© 2026 {PROFILE.name}</p>

        <div className="flex items-center gap-6">
          <span className="hidden font-mono text-ash/65 sm:inline">
            React &middot; Vite &middot; Tailwind CSS &middot; GSAP
          </span>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-mono text-ash transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
