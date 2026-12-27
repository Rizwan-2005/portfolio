import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const { education } = PROFILE;
  const pct = (education.cgpaNumeric / 10) * 100;

  return (
    <section
      id="education"
      className="relative overflow-hidden border-t border-[#AAB4C2]/10 bg-[#0B0E15] py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow="Academic Foundation"
          title="Education."
          italicWord="Education."
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="glass-panel glass-panel-hover relative mt-10 overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          <div className="specular-line absolute inset-x-10 top-0 h-px" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#398BFF]/12 blur-[90px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#398BFF]/35 bg-[#398BFF]/12 text-[#A9DCFF]">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <span className="rounded-lg border border-[#AAB4C2]/18 bg-[#090B10]/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A9DCFF]">
                  Undergraduate Degree
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-[#F5F7FA] sm:text-3xl">
                {education.degree}
              </h3>
              <p className="mt-1 font-tech text-lg text-[#A9DCFF]">{education.major}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A3ADBA]">
                <span className="inline-flex items-center gap-2 text-[#D5DCE6]">
                  <MapPin className="h-4 w-4 text-[#398BFF]" />
                  {education.institution}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A9DCFF]">
                  <Calendar className="h-4 w-4 text-[#398BFF]" />
                  {education.period}
                </span>
              </div>
            </div>

            {/* CGPA Display */}
            <div className="rounded-2xl border border-[#AAB4C2]/14 bg-[#090B10]/65 p-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3ADBA]">
                  <Award className="h-4 w-4 text-[#398BFF]" />
                  CGPA
                </span>
                <span className="font-mono text-xs text-[#AAB4C2]">Scale 10.0</span>
              </div>

              <p className="mt-3 font-display text-4xl font-bold text-electric-ice">
                {education.cgpa}
              </p>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#181E28]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#398BFF] to-[#A9DCFF] shadow-[0_0_16px_rgba(57,139,255,0.6)]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
