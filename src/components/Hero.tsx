import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const HeroScene = lazy(() =>
  import('./three/HeroScene').then((mod) => ({ default: mod.HeroScene }))
);

interface HeroProps {
  onDownloadResume: () => void;
  resumeChecking?: boolean;
}

export function Hero({ onDownloadResume, resumeChecking }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 lg:pt-20 lg:pb-12"
    >
      {/* Subtle architectural background + ambient blue radial light */}
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[680px] w-[680px] rounded-full bg-[#398BFF]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-15%] h-[520px] w-[520px] rounded-full bg-[#1C3B6E]/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* LEFT CONTENT */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#398BFF]/30 bg-[#11151D]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#398BFF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A9DCFF]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A9DCFF]">
              {PROFILE.greeting}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold tracking-tight text-metallic sm:text-5xl lg:text-[3.45rem] xl:text-[4rem] leading-[1.04]"
          >
            MOHAMMED
            <br />
            <span className="whitespace-nowrap">RIZWAN J</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-lg border border-[#AAB4C2]/20 bg-[#181E28]/85 px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#A9DCFF]">
              <Sparkles className="h-3.5 w-3.5 text-[#398BFF]" />
              {PROFILE.title}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-mono text-[11px] leading-relaxed tracking-wide text-[#A3ADBA] sm:text-xs"
          >
            {PROFILE.secondaryIdentity.join('  |  ')}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-tech text-2xl font-medium leading-[1.22] tracking-tight text-[#F5F7FA] sm:text-3xl"
          >
            Engineering{' '}
            <span className="italic font-normal text-electric-ice">Intelligence.</span>{' '}
            <br className="hidden sm:block" />
            Building Digital Experiences.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#A3ADBA] sm:text-[1.0625rem]"
          >
            {PROFILE.intro}
          </motion.p>

          {/* CTA Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#398BFF] px-6 py-3.5 font-tech text-sm font-medium text-[#F5F7FA] shadow-[0_12px_32px_-10px_rgba(57,139,255,0.6)] transition-all duration-300 hover:bg-[#4B97FF] hover:shadow-[0_16px_40px_-8px_rgba(57,139,255,0.75)] active:scale-[0.98]"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              disabled={resumeChecking}
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#AAB4C2]/25 bg-[#181E28]/75 px-6 py-3.5 font-tech text-sm font-medium text-[#F5F7FA] backdrop-blur-md transition-all duration-300 hover:border-[#A9DCFF]/55 hover:bg-[#1E2736] hover:text-[#A9DCFF] disabled:opacity-60 active:scale-[0.98]"
            >
              <Download className="h-4 w-4 text-[#A9DCFF]" />
              Download Resume
            </button>

            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A3ADBA] transition-colors hover:text-[#A9DCFF]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#398BFF] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A9DCFF]" />
            </a>
          </motion.div>
        </div>

        {/* RIGHT 3D SCULPTURE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto h-[340px] w-full sm:h-[440px] lg:order-2 lg:col-span-6 lg:h-[600px]"
        >
          {/* Minimal HUD frame corners */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-4 hidden sm:block">
            <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#A9DCFF]/30" />
            <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[#A9DCFF]/30" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#A9DCFF]/30" />
            <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#A9DCFF]/30" />
          </div>

          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <div className="h-44 w-44 animate-pulse rounded-full border border-[#398BFF]/30 bg-[#398BFF]/10" />
              </div>
            }
          >
            <HeroScene />
          </Suspense>

          {/* Subtle technical caption */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-[#AAB4C2]/14 bg-[#090B10]/65 px-4 py-1.5 backdrop-blur-md sm:flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#398BFF]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A3ADBA]">
              Neural Core · Interactive 3D
            </span>
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#A3ADBA] transition-colors hover:text-[#A9DCFF] md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em]">Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#AAB4C2]/25 p-1 transition-colors group-hover:border-[#398BFF]/60">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-[#A9DCFF]"
          />
        </span>
        <ArrowDown className="h-3 w-3 opacity-60" />
      </motion.a>
    </section>
  );
}
