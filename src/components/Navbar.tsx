import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  onDownloadResume: () => void;
  resumeChecking?: boolean;
}

export function Navbar({ onDownloadResume, resumeChecking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ['home', 'about', 'skills', 'projects', 'journey', 'credentials', 'contact'];
      let current = '#home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = `#${id}`;
          }
        }
      }
      setActiveHref(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#AAB4C2]/10 bg-[#090B10]/80 backdrop-blur-xl py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Monogram */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Mohammed Rizwan J — Back to top"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#398BFF]/35 bg-[#11151D]/90 font-display text-xs font-bold tracking-wider text-[#F5F7FA] transition-all duration-300 group-hover:border-[#398BFF] group-hover:shadow-[0_0_20px_rgba(57,139,255,0.35)]">
              {PROFILE.initials}
              <span
                className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#398BFF] shadow-[0_0_8px_#398BFF]"
                aria-hidden="true"
              />
            </span>
            <div className="hidden sm:block">
              <span className="block font-display text-sm font-semibold tracking-wide text-[#F5F7FA]">
                Mohammed Rizwan J
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A3ADBA]">
                Full Stack AI Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-[#F5F7FA]'
                      : 'text-[#A3ADBA] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[#398BFF]/30 bg-[#398BFF]/12"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onDownloadResume}
              disabled={resumeChecking}
              className="hidden items-center gap-2 rounded-xl border border-[#AAB4C2]/20 bg-[#181E28]/80 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F7FA] transition-all hover:border-[#398BFF]/60 hover:bg-[#398BFF]/12 hover:text-[#A9DCFF] disabled:opacity-60 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[#398BFF]" />
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-hidden={mobileOpen}
              tabIndex={mobileOpen ? -1 : 0}
              aria-controls="mobile-nav-drawer"
              className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[#AAB4C2]/18 bg-[#11151D]/90 text-[#F5F7FA] transition-all hover:border-[#398BFF]/50 lg:hidden ${
                mobileOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#090B10]/90 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-semibold text-[#F5F7FA]">
                  Mohammed Rizwan J
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#AAB4C2]/20 bg-[#181E28] text-[#F5F7FA]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-3" aria-label="Mobile links">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                    className="group flex items-center justify-between rounded-2xl border border-[#AAB4C2]/10 bg-[#11151D]/80 px-5 py-4 font-display text-xl font-medium text-[#F5F7FA] transition-colors hover:border-[#398BFF]/45 hover:bg-[#181E28]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#398BFF]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
                className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#398BFF] px-6 py-4 font-tech text-sm font-medium text-[#F5F7FA] shadow-blueSubtle transition-transform active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
