import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData.js';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = navRef.current?.querySelector('a:target-current');
        if (currentLink) {
          const href = currentLink.getAttribute('href');
          if (href?.startsWith('#')) setActiveId(href.slice(1));
        }
      };

      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    const homeEl = document.getElementById('home');
    const sections = [
      homeEl,
      ...NAV_LINKS.map((item) => document.getElementById(item.id)),
    ].filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === 'home' ? '' : entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-border-subtle bg-onyx/85 backdrop-blur-md'
          : 'border-b border-transparent bg-onyx/40 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          onClick={() => handleLinkClick('')}
          className="group inline-flex items-baseline text-2xl font-extrabold tracking-tight text-dust transition-opacity hover:opacity-90"
          aria-label={`${PROFILE.name} — Back to top`}
        >
          <span>{PROFILE.wordmark}</span>
          <span className="text-accent transition-transform duration-200 group-hover:scale-110">
            .
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="nav-scrollspy hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                aria-current={isActive ? 'true' : 'false'}
                className={`nav-link text-sm font-medium tracking-wide text-ash hover:text-dust ${
                  isActive ? 'target-current' : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface text-dust transition-colors hover:border-accent hover:text-dust md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-b border-border-subtle bg-surface/95 px-5 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.id)}
                    aria-current={isActive ? 'true' : 'false'}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-onyx text-accent border border-accent/40'
                        : 'text-ash hover:bg-onyx/70 hover:text-dust border border-transparent'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
