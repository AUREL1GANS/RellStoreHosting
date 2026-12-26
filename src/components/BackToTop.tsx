import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface BackToTopProps {
  visible: boolean;
  progress: number;
  onClick: () => void;
}

export function BackToTop({ visible, progress, onClick }: BackToTopProps) {
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={onClick}
          initial={{ opacity: 0, scale: 0.78, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.78, y: 18 }}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-blue-600 shadow-lg shadow-blue-900/20 backdrop-blur-md border border-slate-200 hover:bg-blue-50 dark:bg-[#0b1938]/90 dark:text-sky-300 dark:border-blue-400/25 dark:hover:bg-[#112554] dark:shadow-[0_10px_28px_rgba(12,74,230,0.35)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="opacity-15"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="text-blue-600 dark:text-sky-400 transition-[stroke-dashoffset] duration-150 ease-out"
            />
          </svg>
          <ArrowUp className="relative h-4 w-4" strokeWidth={2.4} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
