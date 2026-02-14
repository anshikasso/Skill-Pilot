import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { validateGitHub, validateLinkedIn } from '../lib/api';

export default function ProfileLinks({ githubUrl, linkedInUrl, onGitHubChange, onLinkedInChange, onValidationChange }) {
  const [githubValid, setGitHubValid] = useState(null);
  const [linkedInValid, setLinkedInValid] = useState(null);
  const [validatingGitHub, setValidatingGitHub] = useState(false);
  const [validatingLinkedIn, setValidatingLinkedIn] = useState(false);
  const [githubError, setGitHubError] = useState(null);
  const [linkedInError, setLinkedInError] = useState(null);

  async function handleGitHubBlur() {
    const url = (githubUrl || '').trim();
    if (!url) {
      setGitHubValid(null);
      setGitHubError(null);
      onValidationChange?.({ githubValid: false });
      return;
    }
    setValidatingGitHub(true);
    setGitHubError(null);
    try {
      const res = await validateGitHub(url);
      setGitHubValid(res.valid);
      setGitHubError(res.valid ? null : res.error);
      onValidationChange?.({ githubValid: res.valid });
    } catch {
      setGitHubValid(false);
      setGitHubError('Validation failed');
      onValidationChange?.({ githubValid: false });
    } finally {
      setValidatingGitHub(false);
    }
  }

  async function handleLinkedInBlur() {
    const url = (linkedInUrl || '').trim();
    if (!url) {
      setLinkedInValid(null);
      setLinkedInError(null);
      onValidationChange?.({ linkedInValid: false });
      return;
    }
    setValidatingLinkedIn(true);
    setLinkedInError(null);
    try {
      const res = await validateLinkedIn(url);
      setLinkedInValid(res.valid);
      setLinkedInError(res.valid ? null : res.error);
      onValidationChange?.({ linkedInValid: res.valid });
    } catch {
      setLinkedInValid(false);
      setLinkedInError('Validation failed');
      onValidationChange?.({ linkedInValid: false });
    } finally {
      setValidatingLinkedIn(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="w-full max-w-xl mx-auto space-y-4"
    >
      <div className="relative">
        <Github className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400 z-10" />
        <input
          type="url"
          value={githubUrl || ''}
          onChange={(e) => onGitHubChange?.(e.target.value)}
          onBlur={handleGitHubBlur}
          placeholder="GitHub Profile URL (optional)"
          className="w-full pl-12 pr-12 py-4 rounded-full
            bg-white/60 dark:bg-charcoal/60 backdrop-blur-xl
            border border-white/50 dark:border-mint/20
            focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent
            placeholder-gray-500 dark:placeholder-gray-400
            transition-all duration-300"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          {validatingGitHub && <Loader2 className="w-5 h-5 animate-spin text-gray-400" />}
          {!validatingGitHub && githubValid === true && <CheckCircle className="w-5 h-5 text-mint" />}
          {!validatingGitHub && githubValid === false && <XCircle className="w-5 h-5 text-red-500" />}
        </div>
        {githubError && (
          <p className="text-xs text-red-500 mt-1 ml-4">{githubError}</p>
        )}
      </div>

      <div className="relative">
        <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0A66C2] z-10" />
        <input
          type="url"
          value={linkedInUrl || ''}
          onChange={(e) => onLinkedInChange?.(e.target.value)}
          onBlur={handleLinkedInBlur}
          placeholder="LinkedIn Profile URL (optional)"
          className="w-full pl-12 pr-12 py-4 rounded-full
            bg-white/60 dark:bg-charcoal/60 backdrop-blur-xl
            border border-white/50 dark:border-mint/20
            focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent
            placeholder-gray-500 dark:placeholder-gray-400
            transition-all duration-300"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          {validatingLinkedIn && <Loader2 className="w-5 h-5 animate-spin text-gray-400" />}
          {!validatingLinkedIn && linkedInValid === true && <CheckCircle className="w-5 h-5 text-mint" />}
          {!validatingLinkedIn && linkedInValid === false && <XCircle className="w-5 h-5 text-red-500" />}
        </div>
        {linkedInError && (
          <p className="text-xs text-red-500 mt-1 ml-4">{linkedInError}</p>
        )}
      </div>
    </motion.div>
  );
}
