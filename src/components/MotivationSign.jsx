import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function MotivationSign({ quote }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="flex justify-center my-8"
    >
      <div className="relative inline-flex items-center gap-2 px-6 py-4 rounded-3xl
        bg-accent/20 dark:bg-mint/20 backdrop-blur-xl
        border-2 border-accent/40 dark:border-mint/40
        shadow-soft">
        <Sparkles className="w-5 h-5 text-accent dark:text-mint flex-shrink-0" />
        <p className="text-sm sm:text-base font-medium text-gray-800 dark:text-white text-center">
          {quote}
        </p>
      </div>
    </motion.div>
  );
}
