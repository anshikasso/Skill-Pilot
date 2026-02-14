import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function RoadMilestone({ milestone, index, onComplete }) {
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setCompleted(true);
    onComplete?.();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#34D399', '#F97316', '#ffffff'],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1 }}
      className={`relative flex items-start gap-4 p-4 sm:p-5 rounded-3xl
        backdrop-blur-xl border transition-all duration-300
        ${completed
          ? 'bg-mint/20 dark:bg-mint/10 border-mint/40 opacity-75'
          : 'bg-white/60 dark:bg-charcoal/60 border-white/50 dark:border-mint/20'
        }`}
    >
      <motion.button
        onClick={handleComplete}
        disabled={completed}
        whileHover={!completed ? { scale: 1.1 } : {}}
        whileTap={!completed ? { scale: 0.95 } : {}}
        className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center
          transition-all duration-300
          ${completed
            ? 'bg-mint text-white shadow-glow-mint'
            : 'bg-white/80 dark:bg-charcoal/80 border-2 border-gray-300 dark:border-gray-500 hover:border-mint'
          }`}
      >
        <AnimatePresence mode="wait">
          {completed ? (
            <motion.div
              key="check"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <Check className="w-5 h-5" strokeWidth={3} />
            </motion.div>
          ) : (
            <motion.span
              key="empty"
              className="w-4 h-4 rounded-full border-2 border-gray-400 dark:border-gray-500"
              exit={{ scale: 0 }}
            />
          )}
        </AnimatePresence>
      </motion.button>

      <div className="flex-1 min-w-0">
        <h4 className={`font-semibold text-gray-900 dark:text-white ${completed ? 'line-through opacity-70' : ''}`}>
          {milestone.title}
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          {milestone.description}
        </p>
        <p className="text-xs text-mint font-medium mt-2">
          Complete in {milestone.days} days
        </p>
      </div>
    </motion.div>
  );
}
