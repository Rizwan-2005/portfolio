import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Philosophy } from './components/Philosophy';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeToast } from './components/ResumeToast';
import { useResumeDownload } from './hooks/useResumeDownload';

export function App() {
  const { status, downloadResume, dismiss } = useResumeDownload();
  const isChecking = status === 'checking';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090B10] text-[#F5F7FA]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#398BFF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F5F7FA]"
        >
          Skip to main content
        </a>

        {/* Subtle global film grain */}
        <div className="noise-overlay fixed inset-0 z-30" aria-hidden="true" />

        <Navbar onDownloadResume={downloadResume} resumeChecking={isChecking} />

        <main id="main-content">
          <Hero onDownloadResume={downloadResume} resumeChecking={isChecking} />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Education />
          <Certifications />
          <Philosophy />
          <Contact onDownloadResume={downloadResume} resumeChecking={isChecking} />
        </main>

        <Footer />

        <ResumeToast status={status} onDismiss={dismiss} />
      </div>
    </MotionConfig>
  );
}

export default App;
