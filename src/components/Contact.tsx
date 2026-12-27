import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactProps {
  onDownloadResume: () => void;
  resumeChecking?: boolean;
}

export function Contact({ onDownloadResume, resumeChecking }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#AAB4C2]/10 bg-[#090B10] py-24 sm:py-32"
    >
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[#398BFF]/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="glass-panel relative overflow-hidden rounded-[2.25rem] p-7 text-center sm:p-12 lg:p-16"
        >
          <div className="specular-line absolute inset-x-12 top-0 h-px" aria-hidden="true" />

          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#398BFF]/30 bg-[#11151D]/85 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A9DCFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#398BFF]" />
            08 · Get In Touch
          </div>

          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl leading-[1.08]">
            Let&apos;s Build Something{' '}
            <span className="italic font-normal text-electric-ice">Intelligent.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A3ADBA] sm:text-lg">
            Have an interesting idea, technical challenge or opportunity? Let&apos;s connect and
            create something meaningful.
          </p>

          {/* Verified Contact Console Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            {/* Email Card */}
            <div className="rounded-2xl border border-[#AAB4C2]/14 bg-[#090B10]/70 p-5 sm:col-span-2 lg:col-span-2">
              <div className="flex items-center justify-between">
                <Mail className="h-4 w-4 text-[#398BFF]" />
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-md border border-[#AAB4C2]/15 bg-[#181E28] px-2 py-1 font-mono text-[10px] text-[#A3ADBA] transition-colors hover:border-[#398BFF]/40 hover:text-[#A9DCFF]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#A9DCFF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A3ADBA]">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block whitespace-nowrap font-tech text-[12.5px] font-medium tracking-tight text-[#F5F7FA] transition-colors hover:text-[#A9DCFF] sm:text-sm"
              >
                {PROFILE.email}
              </a>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#AAB4C2]/14 bg-[#090B10]/70 p-5 transition-colors hover:border-[#398BFF]/45 sm:col-span-1 lg:col-span-2"
            >
              <div className="flex items-center justify-between">
                <Linkedin className="h-4 w-4 text-[#398BFF]" />
                <ArrowUpRight className="h-4 w-4 text-[#A3ADBA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A9DCFF]" />
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A3ADBA]">
                LinkedIn
              </p>
              <p className="mt-1 whitespace-nowrap font-tech text-[11.5px] font-medium tracking-tight text-[#F5F7FA] group-hover:text-[#A9DCFF] sm:text-[13px]">
                {PROFILE.linkedinLabel}
              </p>
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#AAB4C2]/14 bg-[#090B10]/70 p-5 transition-colors hover:border-[#398BFF]/45 sm:col-span-1 lg:col-span-2"
            >
              <div className="flex items-center justify-between">
                <Github className="h-4 w-4 text-[#398BFF]" />
                <ArrowUpRight className="h-4 w-4 text-[#A3ADBA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A9DCFF]" />
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A3ADBA]">
                GitHub
              </p>
              <p className="mt-1 whitespace-nowrap font-tech text-[13px] font-medium tracking-tight text-[#F5F7FA] group-hover:text-[#A9DCFF]">
                {PROFILE.githubLabel}
              </p>
            </a>

            {/* Location Card */}
            <div className="rounded-2xl border border-[#AAB4C2]/14 bg-[#090B10]/70 p-5 sm:col-span-2 lg:col-span-2">
              <MapPin className="h-4 w-4 text-[#398BFF]" />
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A3ADBA]">
                Location
              </p>
              <p className="mt-1 font-tech text-sm font-medium text-[#F5F7FA]">
                {PROFILE.location}
              </p>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#398BFF] px-7 py-3.5 font-tech text-sm font-medium text-[#F5F7FA] shadow-[0_12px_32px_-10px_rgba(57,139,255,0.65)] transition-all hover:bg-[#4B97FF] active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#AAB4C2]/24 bg-[#181E28]/85 px-6 py-3.5 font-tech text-sm font-medium text-[#F5F7FA] transition-all hover:border-[#398BFF]/60 hover:text-[#A9DCFF] active:scale-[0.98]"
            >
              <Linkedin className="h-4 w-4 text-[#398BFF]" />
              Connect on LinkedIn
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#AAB4C2]/24 bg-[#181E28]/85 px-6 py-3.5 font-tech text-sm font-medium text-[#F5F7FA] transition-all hover:border-[#398BFF]/60 hover:text-[#A9DCFF] active:scale-[0.98]"
            >
              <Github className="h-4 w-4 text-[#A9DCFF]" />
              View GitHub
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              disabled={resumeChecking}
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#AAB4C2]/24 bg-[#181E28]/85 px-6 py-3.5 font-tech text-sm font-medium text-[#F5F7FA] transition-all hover:border-[#A9DCFF]/55 hover:text-[#A9DCFF] disabled:opacity-60 active:scale-[0.98]"
            >
              <Download className="h-4 w-4 text-[#A9DCFF]" />
              Download Resume
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
