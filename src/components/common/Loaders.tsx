import { motion } from 'motion/react';

export const PageLoader = () => (
  <motion.div
    initial={{ opacity: 1 }}
    animate={{ opacity: 0 }}
    exit={{ opacity: 1 }}
    transition={{ duration: 0.5, ease: 'easeInOut' }}
    className="fixed inset-0 z-[9999] bg-background-light dark:bg-background-dark flex items-center justify-center pointer-events-none"
  >
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      <span className="text-primary font-medium tracking-widest uppercase text-sm">Olea</span>
    </div>
  </motion.div>
);

export const ButtonLoader = () => (
  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
);
