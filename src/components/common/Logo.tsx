import React from 'react';
import { cn } from '../../lib/utils';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'footer';
}

/**
 * Centralized Logo component for the mondas brand.
 */
export const Logo: React.FC<LogoProps> = ({ className, variant = 'default' }) => {
  const { t } = useTranslation();

  return (
    <div className={cn("flex flex-col items-start", className)}>
      <div 
        className={cn(
          "bg-primary transition-colors duration-300",
          variant === 'default' ? "h-6 w-24" : "h-9 w-36"
        )}
        style={{
          maskImage: "url('/logo.png')",
          WebkitMaskImage: "url('/logo.png')",
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'left center',
          WebkitMaskPosition: 'left center',
        }}
        aria-label="mondas"
      />
      <motion.span 
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "font-serif text-[6.5px] tracking-[0.3em] uppercase mt-[3px] leading-none font-normal block text-left whitespace-nowrap",
          "text-text-main"
        )}
      >
        {t('common.logo_slogan', 'das gold von dougga')}
      </motion.span>
    </div>
  );
};
