import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-4"
    >
      <div className="max-w-6xl mx-auto flex justify-end">
        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-8 rounded-full p-1 transition-colors
            bg-white/70 dark:bg-charcoal/70 backdrop-blur-xl
            border border-white/30 dark:border-mint/20
            shadow-soft hover:shadow-soft-lg"
          aria-label="Toggle theme"
        >
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="absolute top-1 w-6 h-6 rounded-full flex items-center justify-center
              bg-accent dark:bg-mint shadow-glow-orange dark:shadow-glow-mint"
            style={{ left: theme === 'dark' ? '4px' : '28px' }}
          >
            {theme === 'light' ? (
              <Sun className="w-3.5 h-3.5 text-white" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-navy" />
            )}
          </motion.div>
        </motion.button>
      </div>
    </motion.nav>
  );
}
