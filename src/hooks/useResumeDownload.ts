import { useCallback, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export type ResumeStatus = 'idle' | 'checking' | 'missing' | 'downloaded';

export function useResumeDownload() {
  const [status, setStatus] = useState<ResumeStatus>('idle');

  const downloadResume = useCallback(async () => {
    setStatus('checking');
    try {
      const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = PROFILE.resumePath;
        link.download = 'Mohammed_Rizwan_J_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setStatus('downloaded');
      } else {
        setStatus('missing');
      }
    } catch {
      setStatus('missing');
    }
  }, []);

  const dismiss = useCallback(() => setStatus('idle'), []);

  return { status, downloadResume, dismiss };
}
