import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';
import { fadeInUp, staggerContainer } from '../../lib/animations';

const FAQS = [
  {
    key: 'shelf_life',
    q: 'Wie lange ist das Olivenöl haltbar?',
    a: 'Ungeöffnet hält unser Olivenöl ca. 18-24 Monate. Einmal geöffnet, empfehlen wir den Verzehr innerhalb von 3-6 Monaten, um das maximale Aroma zu bewahren.'
  },
  {
    key: 'cold_pressed',
    q: 'Was bedeutet "Kaltgepresst"?',
    a: 'Das bedeutet, dass die Temperatur während der Extraktion 27°C nie überschreitet. Dies schützt die wertvollen Inhaltsstoffe und Antioxidantien.'
  },
  {
    key: 'storage',
    q: 'Wie lagere ich mein Öl am besten?',
    a: 'Kühl (aber nicht im Kühlschrank) und vor direktem Sonnenlicht geschützt. Unsere dunklen Flaschen helfen bereits dabei, Licht abzuschirmen.'
  }
];

export const FAQ = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen pt-24 pb-24 bg-bg-page px-6 lg:px-12 font-sans">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center mb-24"
        >
          <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-widest text-[10px] mb-4 block underline decoration-primary decoration-4 underline-offset-8">Help Center</motion.span>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl font-bold tracking-tighter uppercase mb-8">{t('nav.faq')}</motion.h1>
          <motion.div variants={fadeInUp} className="relative max-w-sm mx-auto">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted/50" size={16} />
             <input placeholder={t('shop.search')} className="w-full bg-bg-card border border-border-subtle px-12 py-3 text-xs focus:ring-1 focus:ring-primary rounded-full" />
          </motion.div>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {FAQS.map((faq, i) => (
            <motion.div key={i} variants={fadeInUp} className="border border-border-subtle overflow-hidden rounded-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 flex justify-between items-center bg-bg-card hover:bg-bg-page transition-all"
              >
                <span className="font-bold text-sm text-left pr-4 uppercase tracking-wider">{t(`faq.${faq.key}.q`, faq.q)}</span>
                {openIndex === i ? <Minus size={18} className="text-primary" /> : <Plus size={18} className="text-text-muted/50" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 pt-2 text-text-muted leading-relaxed text-sm">
                      {t(`faq.${faq.key}.a`, faq.a)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-24 p-12 bg-primary/5 border border-primary/10 text-center rounded-sm">
          <h3 className="text-xl font-bold uppercase tracking-widest mb-4">{t('contact.still_questions', 'Still have questions?')}</h3>
          <p className="text-text-muted text-sm mb-8">{t('contact.still_questions_desc', 'Our expert team is happy to help with specific questions about varieties or cooperations.')}</p>
          <Link to="/contact" className="btn-mondas inline-block">
            {t('contact.form_title')}
          </Link>
        </div>
      </div>
    </div>
  );
};
