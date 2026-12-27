import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Layers, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { useInView } from '../hooks/useInView';

const AboutScene = lazy(() =>
  import('./three/AboutScene').then((mod) => ({ default: mod.AboutScene }))
);

export function About() {
  const { ref: sceneContainerRef, hasBeenInView } = useInView();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#AAB4C2]/10 bg-[#0B0E15] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#398BFF]/8 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: BIO + DETAILS */}
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Beyond the Code."
              italicWord="Code."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-8 space-y-5 text-base leading-relaxed text-[#A3ADBA] sm:text-[1.0625rem]"
            >
              {PROFILE.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>

            {/* Quick Verified Snapshot Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center gap-2.5 text-[#A9DCFF]">
                  <GraduationCap className="h-4 w-4 text-[#398BFF]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Education
                  </span>
                </div>
                <p className="mt-2.5 font-tech text-sm font-medium text-[#F5F7FA]">
                  {PROFILE.education.degree} — {PROFILE.education.major}
                </p>
                <p className="mt-1 text-xs text-[#A3ADBA]">
                  {PROFILE.education.institution}
                </p>
                <div className="mt-3 flex items-center gap-3 font-mono text-xs text-[#A9DCFF]">
                  <span>{PROFILE.education.period}</span>
                  <span className="text-[#AAB4C2]/40">•</span>
                  <span>CGPA: {PROFILE.education.cgpa}</span>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center gap-2.5 text-[#A9DCFF]">
                  <MapPin className="h-4 w-4 text-[#398BFF]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Base Location
                  </span>
                </div>
                <p className="mt-2.5 font-tech text-sm font-medium text-[#F5F7FA]">
                  {PROFILE.location}
                </p>
                <p className="mt-1 text-xs text-[#A3ADBA]">
                  Available for full-stack software engineering &amp; AI opportunities.
                </p>
                <div className="mt-3 flex items-center gap-2 font-mono text-xs text-[#A9DCFF]">
                  <Layers className="h-3.5 w-3.5 text-[#398BFF]" />
                  <span>Full Stack · Backend · AI</span>
                </div>
              </div>
            </motion.div>

            {/* Professional Interests */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="mt-8"
            >
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#AAB4C2]">
                Professional Interests
              </p>
              <div className="flex flex-wrap gap-2.5">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-xl border border-[#AAB4C2]/15 bg-[#181E28]/75 px-3.5 py-2 font-tech text-xs text-[#F5F7FA] transition-colors hover:border-[#398BFF]/45 hover:text-[#A9DCFF]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT: SOPHISTICATED 3D ARCHITECTURE VISUAL */}
          <motion.div
            ref={sceneContainerRef}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
              <div className="specular-line h-px w-full" aria-hidden="true" />
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#A3ADBA]">
                <span>3D System Stack</span>
                <span className="text-[#A9DCFF]">UI · API · AI</span>
              </div>

              <div className="relative h-[320px] w-full sm:h-[380px]">
                {hasBeenInView && (
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center">
                        <div className="h-32 w-32 animate-pulse rounded-2xl border border-[#398BFF]/30 bg-[#398BFF]/10" />
                      </div>
                    }
                  >
                    <AboutScene />
                  </Suspense>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-[#AAB4C2]/10 pt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3ADBA]">
                <div className="rounded-lg bg-[#090B10]/50 py-2">
                  <span className="block text-[#A9DCFF]">01</span>
                  Interface
                </div>
                <div className="rounded-lg bg-[#090B10]/50 py-2">
                  <span className="block text-[#398BFF]">02</span>
                  Backend
                </div>
                <div className="rounded-lg bg-[#090B10]/50 py-2">
                  <span className="block text-[#A9DCFF]">03</span>
                  AI &amp; Data
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
