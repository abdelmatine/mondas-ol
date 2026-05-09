import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '../../lib/animations';

import { Logo } from './Logo';

export const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

    const setBrandTheme = (color: string) => {
    document.documentElement.style.setProperty('--brand-primary', color);
  };

  const scrollToTop = (e: React.MouseEvent) => {
    if (window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-bg-nav border-t border-border-subtle pt-16 pb-8 px-6 lg:px-12">
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
      >
        <motion.div variants={fadeInUp} className="flex flex-col gap-8 md:col-span-1 lg:col-span-1">
          <Link to="/" onClick={scrollToTop} className="inline-block group">
            <motion.div
              whileHover={{ x: 5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Logo variant="footer" />
            </motion.div>
          </Link>
                      {/* Theme Accent Picker */}
            <div className="hidden md:flex items-center gap-3 px-3 py-1.5 border border-border-subtle rounded-full bg-bg-card/30 w-fit">
              {[
                { color: '#a09568', name: 'Original' },
                { color: '#c5a059', name: 'Golden' },
                { color: '#2d5a27', name: 'Olive' },
                { color: '#8c7355', name: 'Earth' }
              ].map((theme) => (
                <motion.button 
                  key={theme.color}
                  onClick={() => setBrandTheme(theme.color)} 
                  whileHover={{ scale: 1.3, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-3 h-3 rounded-full transition-shadow duration-500 hover:shadow-[0_0_8px_rgba(0,0,0,0.2)]"
                  style={{ backgroundColor: theme.color }}
                  title={theme.name}
                />
              ))}
            </div>

          <p className="text-text-muted text-sm leading-relaxed max-w-xs">
            {t('footer.description', 'Premium olive oil from the sunniest groves in the world. Quality you can taste, tradition you can feel.')}
          </p>
          <div className="flex gap-6">
            {[
              { icon: Instagram, href: "#", name: "Instagram" },
              { icon: Facebook, href: "#", name: "Facebook" },
              { icon: Twitter, href: "#", name: "Twitter" }
            ].map((social, i) => (
              <motion.a 
                key={social.name}
                href={social.href}
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-text-muted hover:text-primary transition-colors duration-500"
              >
                <social.icon size={22} strokeWidth={1.5} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <h4 className="font-bold uppercase text-[10px] tracking-widest mb-8 text-text-main border-b border-border-subtle pb-2 inline-block italic">
            {t('footer.navigation', 'Navigation')}
          </h4>
          <ul className="flex flex-col gap-5 text-[10px] uppercase font-bold tracking-[0.2em] text-text-muted">
            {[
              { to: "/", label: t('nav.home'), onClick: scrollToTop },
              { to: "/shop", label: t('nav.shop') },
              { to: "/gallery", label: t('nav.gallery', 'Gallery') },
              { to: "/story", label: t('nav.story') },
              { to: "/blog", label: t('nav.blog', 'Blog') }
            ].map((link) => (
              <motion.li key={link.to} whileHover={{ x: 5 }} transition={{ duration: 0.4 }}>
                <Link to={link.to} onClick={(e) => link.onClick?.(e)} className="hover:text-primary transition-colors duration-300">
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <h4 className="font-bold uppercase text-[10px] tracking-widest mb-8 text-text-main border-b border-border-subtle pb-2 inline-block italic">
            {t('footer.support', 'Support')}
          </h4>
          <ul className="flex flex-col gap-5 text-[10px] uppercase font-bold tracking-[0.2em] text-text-muted">
            {[
              { to: "/faq", label: t('nav.faq') },
              { to: "/shipping", label: t('footer.shipping', 'Shipping') },
              { to: "/contact", label: t('nav.contact') },
              { to: "/privacy", label: t('footer.privacy', 'Privacy') }
            ].map((link) => (
              <motion.li key={link.to} whileHover={{ x: 5 }} transition={{ duration: 0.4 }}>
                <Link to={link.to} className="hover:text-primary transition-colors duration-300">
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <h4 className="font-bold uppercase text-[10px] tracking-widest mb-6 text-text-main">{t('footer.newsletter.title', 'Newsletter')}</h4>
          <p className="text-xs text-text-muted mb-6 font-medium">
            {t('footer.newsletter.subtitle', 'Receive exclusive offers and recipes.')}
          </p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder={t('auth.placeholders.email', 'Email Address')}
              className="bg-bg-card border border-border-subtle px-4 py-2 text-xs w-full focus:outline-none focus:border-primary h-[45px] rounded-sm text-text-main"
            />
            <button className="bg-primary text-primary-foreground px-6 py-2 text-[10px] font-bold uppercase tracking-widest shrink-0 rounded-sm hover:brightness-110 transition-all">
              {t('footer.newsletter.button', 'Join')}
            </button>
          </div>
        </motion.div>
      </motion.div>

      <div className="max-w-7xl mx-auto border-t border-border-subtle pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
        <p>© {year} {t('footer.rights', 'Olea Olive Oil. All rights reserved.')}</p>
        <p className="font-bold tracking-tighter text-primary opacity-50 uppercase">{t('footer.designed_by', 'Designed by Olea Team')}</p>
      </div>
    </footer>
  );
};
