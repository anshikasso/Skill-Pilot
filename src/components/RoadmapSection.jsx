import { motion } from 'framer-motion';
import RoadMilestone from './RoadMilestone';
import MotivationSign from './MotivationSign';
import { Loader2, AlertCircle } from 'lucide-react';

const MOTIVATION_QUOTES = [
  'Congratulations on completing Week 1! 🎉',
  '"The only way to do great work is to love what you do." – Steve Jobs',
  'You\'re making amazing progress! Keep going! 💪',
  '"Career success is a journey, not a destination."',
];

function getMotivationQuote(milestoneIndex) {
  const signMilestones = [2, 5, 9, 12];
  const idx = signMilestones.indexOf(milestoneIndex);
  return idx >= 0 ? MOTIVATION_QUOTES[idx] : null;
}

export default function RoadmapSection({ milestones = [], loading, error }) {
  const hasContent = milestones?.length > 0;
  const showSection = hasContent || loading || error;

  if (!showSection) return null;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="py-20 px-4 scroll-mt-20"
      id="roadmap"
    >
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-center mb-16
            text-gray-900 dark:text-white"
        >
          30-Day Career Roadmap
        </motion.h2>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 gap-4"
          >
            <Loader2 className="w-12 h-12 text-accent animate-spin" />
            <p className="text-gray-600 dark:text-gray-400">Creating your personalized roadmap...</p>
          </motion.div>
        )}

        {error && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 gap-4 text-red-500 dark:text-red-400"
          >
            <AlertCircle className="w-12 h-12" />
            <p className="text-center">{error}</p>
          </motion.div>
        )}

        {hasContent && !loading && (
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2
              bg-gradient-to-b from-accent via-mint/80 to-accent/40 rounded-full opacity-40
              dark:opacity-60" />

            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`lg:max-w-[85%] ${index % 2 === 0 ? 'lg:ml-0 lg:mr-auto' : 'lg:ml-auto lg:mr-0'}`}
                >
                  <RoadMilestone milestone={milestone} index={index} />
                  {getMotivationQuote(index) && (
                    <MotivationSign quote={getMotivationQuote(index)} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}
