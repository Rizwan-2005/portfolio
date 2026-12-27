import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Braces,
  Container,
  Cpu,
  Database,
  Layout,
  Server,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  devops: Container,
  analytics: BarChart3,
  'core-cs': Cpu,
};

export function Skills() {
  const [selected, setSelected] = useState<string>('all');

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selected);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[#AAB4C2]/10 bg-[#090B10] py-24 sm:py-32"
    >
      <div className="arch-grid-fine pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#398BFF]/8 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Technical Capabilities"
            title="My Technical Universe."
            italicWord="Universe."
            description="Structured across frontend engineering, Python backend systems, databases, DevOps workflows, data analytics, and computer science fundamentals."
          />

          <div className="flex items-center gap-2 font-mono text-xs text-[#A3ADBA]">
            <Braces className="h-4 w-4 text-[#398BFF]" />
            <span>{SKILL_CATEGORIES.length} Domains · Verified Stack</span>
          </div>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selected === 'all'}
            onClick={() => setSelected('all')}
            className={`relative rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
              selected === 'all'
                ? 'text-[#F5F7FA]'
                : 'border border-[#AAB4C2]/14 bg-[#11151D]/70 text-[#A3ADBA] hover:border-[#398BFF]/40 hover:text-[#F5F7FA]'
            }`}
          >
            {selected === 'all' && (
              <motion.span
                layoutId="skill-tab-indicator"
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-xl border border-[#398BFF]/55 bg-[#398BFF]/20 shadow-[0_0_24px_-6px_rgba(57,139,255,0.45)]"
              />
            )}
            All Systems
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selected === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(category.id)}
                className={`relative rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'text-[#F5F7FA]'
                    : 'border border-[#AAB4C2]/14 bg-[#11151D]/70 text-[#A3ADBA] hover:border-[#398BFF]/40 hover:text-[#F5F7FA]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-tab-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-[#398BFF]/55 bg-[#398BFF]/20 shadow-[0_0_24px_-6px_rgba(57,139,255,0.45)]"
                  />
                )}
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Glass Cards */}
        <div
          className={`mt-10 grid gap-6 ${
            selected === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 lg:max-w-2xl'
          }`}
        >
          <AnimatePresence mode="wait">
            {visibleCategories.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id] ?? Cpu;
              return (
                <motion.div
                  key={`${selected}-${cat.id}`}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.18, delay: selected === 'all' ? idx * 0.025 : 0 }}
                >
                  <TiltCard
                    intensity={5}
                    className="glass-panel glass-panel-hover h-full rounded-3xl p-6 sm:p-7"
                  >
                    <div className="specular-line absolute inset-x-6 top-0 h-px" aria-hidden="true" />

                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#398BFF]/30 bg-[#398BFF]/12 text-[#A9DCFF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#AAB4C2]/70">
                        {cat.code}
                      </span>
                    </div>

                    <h3 className="mt-5 font-tech text-xl font-semibold text-[#F5F7FA]">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3ADBA]">
                      {cat.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-[#AAB4C2]/14 bg-[#090B10]/65 px-3 py-1.5 font-mono text-xs text-[#E4E9F1] transition-colors hover:border-[#398BFF]/45 hover:text-[#A9DCFF]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
