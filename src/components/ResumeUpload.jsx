import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { uploadResume } from '../lib/api';

export default function ResumeUpload({ onUploadComplete, disabled }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  async function processFile(file) {
    setError(null);
    setIsUploading(true);

    try {
      const result = await uploadResume(file);
      setUploadComplete(true);
      setTimeout(() => onUploadComplete?.(result), 500);
    } catch (err) {
      setError(err.message || 'Upload failed');
      setIsUploading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full max-w-xl mx-auto"
    >
      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isUploading && !uploadComplete && !disabled && fileInputRef.current?.click()}
        whileHover={uploadComplete || isUploading || disabled ? {} : { scale: 1.02, y: -4 }}
        className={`
          relative overflow-hidden rounded-4xl p-8 sm:p-10
          backdrop-blur-xl border-2 border-dashed
          transition-all duration-300
          ${!disabled && !uploadComplete && !isUploading ? 'cursor-pointer' : 'cursor-default'}
          ${isDragging ? 'border-accent scale-[1.02]' : 'border-white/50 dark:border-mint/30'}
          ${uploadComplete ? 'bg-mint/20 dark:bg-mint/10 border-mint' : ''}
          ${error ? 'border-red-400 dark:border-red-500' : ''}
          bg-white/50 dark:bg-charcoal/50 shadow-soft hover:shadow-soft-lg
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf,.doc,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword"
          onChange={handleFileSelect}
          className="hidden"
        />

        <AnimatePresence mode="wait">
          {error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-3 text-red-500 dark:text-red-400"
            >
              <AlertCircle className="w-16 h-16" />
              <p className="font-medium text-lg">Upload failed</p>
              <p className="text-sm text-center">{error}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setError(null);
                  fileInputRef.current?.click();
                }}
                className="px-6 py-3 rounded-2xl bg-accent text-white font-medium"
              >
                Try again
              </motion.button>
            </motion.div>
          ) : uploadComplete ? (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3 text-mint"
            >
              <CheckCircle className="w-16 h-16" />
              <p className="font-medium text-lg">Resume uploaded successfully!</p>
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-mint"
                />
                <p className="text-sm opacity-80">Preparing your roadmap...</p>
              </div>
            </motion.div>
          ) : isUploading ? (
            <motion.div
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <Loader2 className="w-12 h-12 text-accent animate-spin" />
              <p className="font-medium">Analyzing your resume with AI...</p>
              <p className="text-sm opacity-70">Extracting skills and generating your roadmap</p>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-accent/20 dark:bg-accent/30 flex items-center justify-center">
                <Upload className="w-10 h-10 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-lg flex items-center justify-center gap-2">
                  <FileText className="w-5 h-5" />
                  Drop your resume here
                </p>
                <p className="text-sm opacity-70 mt-1">PDF or Word (DOC, DOCX)</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="px-6 py-3 rounded-2xl bg-accent text-white font-medium
                  hover:shadow-glow-orange transition-shadow"
              >
                Upload from Desktop
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
