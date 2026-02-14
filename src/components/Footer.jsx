import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-12 px-4 border-t border-white/30 dark:border-mint/20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center justify-center gap-1">
          Built with <Heart className="w-4 h-4 text-accent fill-accent" /> · Personal Career Navigator
        </p>
        <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">
          Your AI-powered Career Co-Pilot
        </p>
      </div>
    </motion.footer>
  );
}
