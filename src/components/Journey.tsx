import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { JOURNEY_ITEMS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { GradTwinNeuralVisual } from './GradTwinNeuralVisual';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'bottom 86%',
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        '.journey-card',
        { y: 20, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-[#AAB4C2]/10 bg-[#090B10] py-24 sm:py-32"
    >
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Training & Internships"
            title="My Professional Journey."
            italicWord="Journey."
            description="Structured technical training, virtual internship exposure, and intensive algorithmic learning programs — clearly distinguished from full-time employment."
          />

          <div className="inline-flex items-center gap-2 rounded-xl border border-[#AAB4C2]/15 bg-[#11151D]/80 px-4 py-2 font-mono text-[11px] text-[#A3ADBA]">
            <Briefcase className="h-3.5 w-3.5 text-[#398BFF]" />
            <span>Training · Internships · L&amp;D Programs</span>
          </div>
        </div>

        {/* Animated Vertical Timeline */}
        <div ref={sectionRef} className="relative mt-14 pl-7 sm:pl-10">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-[#AAB4C2]/16 sm:left-3.5"
          />
          {/* Scroll-linked glowing progress rail */}
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px origin-top bg-gradient-to-b from-[#A9DCFF] via-[#398BFF] to-[#398BFF] shadow-[0_0_14px_rgba(57,139,255,0.75)] sm:left-3.5"
          />

          <div className="space-y-8">
            {JOURNEY_ITEMS.map((item, idx) => (
              <div key={item.id} className="journey-card relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#398BFF] bg-[#090B10] shadow-[0_0_14px_rgba(57,139,255,0.65)] sm:-left-[34px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A9DCFF]" />
                </span>

                <div
                  className={`glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-8 ${
                    item.featuredVisual === 'genai-neural'
                      ? 'border-[#398BFF]/40 shadow-[0_24px_70px_-24px_rgba(57,139,255,0.28)]'
                      : ''
                  }`}
                >
                  {item.featuredVisual === 'genai-neural' && (
                    <div className="specular-line absolute inset-x-10 top-0 h-px" aria-hidden="true" />
                  )}

                  <div
                    className={
                      item.featuredVisual === 'genai-neural'
                        ? 'grid grid-cols-1 items-center gap-6 lg:grid-cols-12'
                        : ''
                    }
                  >
                    <div className={item.featuredVisual === 'genai-neural' ? 'lg:col-span-8' : ''}>
                      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${
                                item.featuredVisual === 'genai-neural'
                                  ? 'border-[#398BFF]/55 bg-[#398BFF]/20 text-[#A9DCFF]'
                                  : 'border-[#398BFF]/35 bg-[#398BFF]/14 text-[#A9DCFF]'
                              }`}
                            >
                              {item.featuredVisual === 'genai-neural' && (
                                <Sparkles className="h-3 w-3 text-[#A9DCFF]" />
                              )}
                              {item.badgeTitle ?? item.type}
                            </span>
                            {item.badgeTitle && (
                              <span className="rounded-lg border border-[#AAB4C2]/18 bg-[#090B10]/65 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#AAB4C2]">
                                Internship
                              </span>
                            )}
                            <span className="font-mono text-[11px] text-[#AAB4C2]/70">
                              0{idx + 1}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
                            {item.role}
                          </h3>

                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#A3ADBA]">
                            <span className="font-tech font-medium text-[#D8E2EE]">
                              {item.organization}
                            </span>
                            {item.location && (
                              <span className="inline-flex items-center gap-1 text-xs">
                                <MapPin className="h-3.5 w-3.5 text-[#398BFF]" />
                                {item.location}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#AAB4C2]/15 bg-[#090B10]/70 px-3.5 py-2 font-mono text-xs text-[#A9DCFF]">
                          <Calendar className="h-3.5 w-3.5 text-[#398BFF]" />
                          {item.period}
                        </div>
                      </div>

                      {item.summary && (
                        <p className="mt-4 text-sm leading-relaxed text-[#A3ADBA]">
                          {item.summary}
                        </p>
                      )}

                      <ul className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                        {item.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD4E1]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#398BFF]" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {item.featuredVisual === 'genai-neural' && (
                      <div className="lg:col-span-4">
                        <GradTwinNeuralVisual />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
