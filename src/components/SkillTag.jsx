import { motion } from 'framer-motion';

export default function SkillTag({ skill, index }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.08, boxShadow: '0 0 24px rgba(52, 211, 153, 0.5)' }}
      className="inline-flex items-center px-4 py-2 rounded-2xl
        bg-white/70 dark:bg-charcoal/70 backdrop-blur-xl
        border border-mint/30 dark:border-mint/40
        text-gray-800 dark:text-gray-200 font-medium text-sm
        shadow-soft hover:shadow-glow-mint
        cursor-default transition-colors"
    >
      {skill}
    </motion.span>
  );
}
