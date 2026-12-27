import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronDown, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Certifications() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="credentials"
      className="relative overflow-hidden border-t border-[#AAB4C2]/10 bg-[#090B10] py-24 sm:py-32"
    >
      <div className="arch-grid-fine pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            eyebrow="Certifications"
            title="Credentials & Recognition."
            italicWord="Recognition."
            description="Verified credentials and design recognition listed in Mohammed Rizwan J's portfolio. Select any credential card to view details."
          />

          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#A3ADBA]">
            <ShieldCheck className="h-4 w-4 text-[#398BFF]" />
            <span>{CERTIFICATIONS.length} Credentials Listed</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const isOpen = expandedId === cert.id;
            const isLastOdd = idx === CERTIFICATIONS.length - 1;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={`glass-panel overflow-hidden rounded-2xl transition-all duration-300 ${
                  isLastOdd ? 'md:col-span-2 lg:col-span-3' : ''
                } ${
                  isOpen
                    ? 'border-[#398BFF]/45 shadow-[0_0_32px_-12px_rgba(57,139,255,0.35)]'
                    : 'hover:border-[#398BFF]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(cert.id)}
                  aria-expanded={isOpen}
                  aria-controls={`cert-panel-${cert.id}`}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#398BFF]/30 bg-[#398BFF]/12 text-[#A9DCFF]">
                        <Award className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A9DCFF]">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-tech text-[0.98rem] font-medium leading-snug text-[#F5F7FA]">
                      {cert.title}
                    </h3>

                    {cert.provider && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#A3ADBA]">
                        {cert.provider}
                      </p>
                    )}
                  </div>

                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 text-[#AAB4C2] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#A9DCFF]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`cert-panel-${cert.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#AAB4C2]/10 bg-[#090B10]/50 px-5 py-4 sm:px-6">
                        <p className="text-xs leading-relaxed text-[#CBD4E1]">{cert.summary}</p>
                        {cert.verificationUrl ? (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A9DCFF] hover:underline"
                          >
                            Verify Credential
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <p className="mt-3 font-mono text-[10px] text-[#A3ADBA]/75">
                            Original certificate file / verification link not supplied yet.
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
