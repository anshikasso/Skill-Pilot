import { motion } from 'framer-motion';
import ResumeUpload from './ResumeUpload';
import ProfileLinks from './ProfileLinks';

export default function HeroSection({
  onResumeUploaded,
  githubUrl,
  linkedInUrl,
  onGitHubChange,
  onLinkedInChange,
  onValidationChange,
  uploadComplete,
}) {
  const handleUploadComplete = (skills) => {
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
    onResumeUploaded?.(skills);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight
          text-gray-900 dark:text-white mb-4">
          Personal Career Navigator
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300">
          Your AI-powered Career Co-Pilot
        </p>
      </motion.div>

      <div className="w-full max-w-xl space-y-8">
        <ResumeUpload onUploadComplete={handleUploadComplete} disabled={uploadComplete} />
        <ProfileLinks
          githubUrl={githubUrl}
          linkedInUrl={linkedInUrl}
          onGitHubChange={onGitHubChange}
          onLinkedInChange={onLinkedInChange}
          onValidationChange={onValidationChange}
        />
      </div>
    </section>
  );
}
