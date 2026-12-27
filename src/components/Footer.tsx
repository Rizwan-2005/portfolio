import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#AAB4C2]/10 bg-[#07090D] py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#398BFF]/35 bg-[#11151D] font-display text-xs font-bold text-[#F5F7FA]">
                {PROFILE.initials}
              </span>
              <span className="font-display text-sm font-semibold tracking-wide text-[#F5F7FA]">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3ADBA]">
              {PROFILE.title} · {PROFILE.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.14em] text-[#A3ADBA] transition-colors hover:text-[#A9DCFF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#AAB4C2]/18 bg-[#11151D] text-[#A3ADBA] transition-colors hover:border-[#398BFF]/50 hover:text-[#A9DCFF]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#AAB4C2]/18 bg-[#11151D] text-[#A3ADBA] transition-colors hover:border-[#398BFF]/50 hover:text-[#A9DCFF]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-2 rounded-xl border border-[#AAB4C2]/18 bg-[#11151D] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A3ADBA] transition-colors hover:border-[#398BFF]/50 hover:text-[#A9DCFF]"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#AAB4C2]/10 pt-6 font-mono text-[11px] text-[#A3ADBA]/75 sm:flex-row">
          <p>© {new Date().getFullYear()} Mohammed Rizwan J. All rights reserved.</p>
          <p>Built with React · TypeScript · Three.js · Tailwind CSS · GSAP</p>
        </div>
      </div>
    </footer>
  );
}
