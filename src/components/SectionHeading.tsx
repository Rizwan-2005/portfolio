import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  italicWord,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title;
    }
    const [before, after] = title.split(italicWord);
    return (
      <>
        {before}
        <span className="italic font-normal text-electric-ice">{italicWord}</span>
        {after}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#A9DCFF] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="text-[#398BFF]">{index}</span>
        <span className="h-px w-8 bg-[#398BFF]/50" aria-hidden="true" />
        <span className="text-[#AAB4C2]">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl leading-[1.08]">
        {renderTitle()}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A3ADBA] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
