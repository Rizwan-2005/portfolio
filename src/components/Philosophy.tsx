import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Cpu, Sparkles } from 'lucide-react';
import { PHILOSOPHY_STEPS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { useInView } from '../hooks/useInView';

const PhilosophyScene = lazy(() =>
  import('./three/PhilosophyScene').then((mod) => ({ default: mod.PhilosophyScene }))
);

const STEP_ICONS = {
  think: Compass,
  engineer: Cpu,
  innovate: Sparkles,
};

export function Philosophy() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PHILOSOPHY_STEPS[activeIndex];
  const { ref: viewerRef, hasBeenInView } = useInView();

  return (
    <section
      id="philosophy"
      className="relative overflow-hidden border-t border-[#AAB4C2]/10 bg-[#0B0E15] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#398BFF]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="07"
          eyebrow="Engineering Philosophy"
          title="How I Approach Systems."
          italicWord="Systems."
          description="Every reliable product begins with structured reasoning, disciplined execution, and purposeful refinement."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive 3-Step Selector */}
          <div className="space-y-4 lg:col-span-6">
            {PHILOSOPHY_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[step.mode];
              const isActive = idx === activeIndex;

              return (
                <motion.button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`group relative w-full overflow-hidden rounded-3xl p-6 text-left transition-all duration-300 sm:p-7 ${
                    isActive
                      ? 'glass-panel border-[#398BFF]/55 shadow-[0_20px_55px_-20px_rgba(57,139,255,0.35)]'
                      : 'border border-[#AAB4C2]/12 bg-[#11151D]/55 hover:border-[#398BFF]/30 hover:bg-[#181E28]/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="philosophy-active-bar"
                      className="absolute inset-y-4 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#A9DCFF] to-[#398BFF]"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors ${
                          isActive
                            ? 'border-[#398BFF]/60 bg-[#398BFF]/20 text-[#A9DCFF]'
                            : 'border-[#AAB4C2]/18 bg-[#090B10]/70 text-[#A3ADBA] group-hover:text-[#A9DCFF]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#398BFF]">
                          {step.number} — {step.tagline}
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowRight
                      className={`mt-2 h-4 w-4 transition-all ${
                        isActive
                          ? 'translate-x-0 text-[#A9DCFF] opacity-100'
                          : '-translate-x-2 text-[#A3ADBA] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A3ADBA] sm:text-[0.95rem]">
                    {step.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {step.principles.map((p) => (
                      <span
                        key={p}
                        className={`rounded-lg px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          isActive
                            ? 'border border-[#398BFF]/30 bg-[#398BFF]/10 text-[#A9DCFF]'
                            : 'border border-[#AAB4C2]/12 bg-[#090B10]/60 text-[#A3ADBA]'
                        }`}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Synchronized 3D Viewport */}
          <div ref={viewerRef} className="lg:col-span-6">
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
              <div className="specular-line absolute inset-x-8 top-0 h-px" aria-hidden="true" />

              <div className="flex items-center justify-between border-b border-[#AAB4C2]/10 pb-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#A3ADBA]">Interactive 3D Stage</span>
                <span className="text-[#A9DCFF]">
                  {activeStep.number} · {activeStep.title}
                </span>
              </div>

              <div className="relative h-[320px] w-full sm:h-[400px]">
                {hasBeenInView && (
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center">
                        <div className="h-36 w-36 animate-pulse rounded-full border border-[#398BFF]/35 bg-[#398BFF]/10" />
                      </div>
                    }
                  >
                    <PhilosophyScene mode={activeStep.mode} />
                  </Suspense>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[#AAB4C2]/10 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A3ADBA]">
                <span>Select any phase to morph geometry</span>
                <div className="flex gap-1.5">
                  {PHILOSOPHY_STEPS.map((s, i) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`View ${s.title} 3D visual`}
                      className={`h-2 rounded-full transition-all ${
                        i === activeIndex ? 'w-6 bg-[#398BFF]' : 'w-2 bg-[#AAB4C2]/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
