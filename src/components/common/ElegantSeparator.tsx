import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface ElegantSeparatorProps {
  className?: string;
  icon?: React.ReactNode;
  bg?: string;
}

export const ElegantSeparator: React.FC<ElegantSeparatorProps> = ({ className, icon, bg = "bg-bg-page" }) => {
  return (
    <div className={cn("relative flex items-center justify-center w-full h-0 z-10", className)}>
      <motion.div 
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent absolute" 
      />
      
      {icon && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={cn("z-10 px-6 relative", bg)}
        >
          <div className={cn("w-10 h-10 border border-primary/20 flex items-center justify-center rotate-45", bg)}>
            <div className="-rotate-45 text-primary/60">
              {icon}
            </div>
          </div>
        </motion.div>
      )}
      
      {!icon && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={cn("z-10 px-8 flex gap-2", bg)}
        >
          <div className="w-1 h-1 rounded-full bg-primary/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse" />
          <div className="w-1 h-1 rounded-full bg-primary/40" />
        </motion.div>
      )}
    </div>
  );
};
