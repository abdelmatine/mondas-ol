import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../lib/animations';

export const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 lg:px-12 bg-bg-page text-text-main">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-24"
        >
          {/* Info Section */}
          <div className="space-y-12">
            <motion.div variants={fadeInUp}>
              <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block underline decoration-primary decoration-4 underline-offset-8 decoration-skip-ink-none">Mondas</span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8">
                {t('contact.title', 'Get in Touch')}
              </h1>
              <p className="text-lg text-text-muted leading-relaxed max-w-lg">
                {t('contact.subtitle', 'Have questions about our selection? We are here to help you experience the true essence of Tunisias golden liquid.')}
              </p>
            </motion.div>

            <div className="grid gap-8">
              {[
                { icon: Mail, label: 'Email', value: 'contact@mondas.tn' },
                { icon: Phone, label: 'Phone', value: '+216 71 000 000' },
                { icon: MapPin, label: 'Address', value: '123 Avenue de l\'Olive, Tunis, TN' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  variants={fadeInUp}
                  className="flex items-center gap-6 p-6 bg-bg-card border border-border-subtle group hover:border-primary transition-colors duration-500"
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-bg-page border border-border-subtle group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                    <item.icon size={20} className="group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">{item.label}</p>
                    <p className="font-bold underline decoration-1 underline-offset-4 decoration-border-subtle">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Form Section */}
          <motion.div 
            variants={fadeInUp}
            className="bg-bg-card border border-border-subtle p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] rotate-12">
              <MessageSquare size={200} />
            </div>
            
            <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.name')}</label>
                  <input type="text" className="w-full bg-bg-page border border-border-subtle px-6 py-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.email')}</label>
                  <input type="email" className="w-full bg-bg-page border border-border-subtle px-6 py-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-500" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('contact.subject', 'Subject')}</label>
                <input type="text" className="w-full bg-bg-page border border-border-subtle px-6 py-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-500" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('contact.message', 'Message')}</label>
                <textarea rows={5} className="w-full bg-bg-page border border-border-subtle px-6 py-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-500 resize-none"></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary text-white py-6 font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
              >
                {t('contact.send', 'Send Message')}
                <Send size={16} />
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
