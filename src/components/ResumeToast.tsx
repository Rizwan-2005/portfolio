import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, FileWarning, X } from 'lucide-react';
import type { ResumeStatus } from '../hooks/useResumeDownload';

interface ResumeToastProps {
  status: ResumeStatus;
  onDismiss: () => void;
}

export function ResumeToast({ status, onDismiss }: ResumeToastProps) {
  const show = status === 'missing' || status === 'downloaded';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-50 w-[min(92vw,390px)] glass-panel rounded-2xl border border-[#398BFF]/35 p-4 shadow-2xl"
        >
          <div className="flex items-start gap-3">
            {status === 'downloaded' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A9DCFF]" />
            ) : (
              <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-[#A9DCFF]" />
            )}

            <div className="min-w-0 flex-1">
              <p className="font-tech text-sm font-medium text-[#F5F7FA]">
                {status === 'downloaded'
                  ? 'Resume download started'
                  : 'Resume PDF not attached yet'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A3ADBA]">
                {status === 'downloaded' ? (
                  'Saving Mohammed_Rizwan_J_Resume.pdf from the portfolio assets.'
                ) : (
                  <>
                    No placeholder file was fabricated. Drop your actual resume PDF at{' '}
                    <code className="rounded bg-[#090B10]/80 px-1.5 py-0.5 font-mono text-[11px] text-[#A9DCFF]">
                      public/MRFD.pdf
                    </code>{' '}
                    to activate instant downloads.
                  </>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#A3ADBA] transition-colors hover:bg-white/5 hover:text-[#F5F7FA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
