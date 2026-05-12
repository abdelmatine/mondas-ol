import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeInUp, staggerContainer, fadeIn, scaleIn } from '../../lib/animations';

export const Story = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-bg-page font-sans selection:bg-primary/20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="/story/story1.jpg" 
            alt="Dougga Ruins" 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-page/20 to-bg-page" />
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-6 max-w-5xl"
        >
          <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">
            {t('story.badge')}
          </motion.span>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-black tracking-tighter uppercase text-white mb-8 leading-[0.9]">
            {t('story.title')}
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-medium leading-relaxed">
            {t('story.subtitle')}
          </motion.p>
        </motion.div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-32 space-y-56">
        
        {/* History Section */}
        <section className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-widest text-[10px] block">
              since 1924
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9]">
              {t('story.history.title')}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-text-muted text-lg leading-[1.8] font-medium">
              {t('story.history.description')}
            </motion.p>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scaleIn}
            className="relative group lg:pl-12"
          >
            <div className="aspect-[4/5] overflow-hidden border border-border-subtle bg-bg-card">
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.1, ease: "easeOut" }}
                src="/story/story2.jpg" 
                alt={t('story.history.image_alt')}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
          </motion.div>
        </section>

        {/* Heritage Section (formerly Founder) */}
        <section className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scaleIn}
            className="order-2 lg:order-1 relative group lg:pr-12"
          >
            <div className="aspect-[4/5] overflow-hidden border border-border-subtle bg-bg-card">
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.1, ease: "easeOut" }}
                src="/story/story3.jpg" 
                alt={t('story.heritage.image_alt')}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-primary/20 -z-10 group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform duration-300" />
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="order-1 lg:order-2 space-y-8"
          >
            <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-widest text-[10px] block">
              the legacy
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9]">
              {t('story.heritage.title')}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-text-muted text-lg leading-[1.8] font-medium">
              {t('story.heritage.description')}
            </motion.p>
          </motion.div>
        </section>

        {/* Process Section */}
        <section className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-widest text-[10px] block">
              handcrafted
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9]">
              {t('story.process.title')}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-text-muted text-lg leading-[1.8] font-medium">
              {t('story.process.description')}
            </motion.p>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scaleIn}
            className="relative group lg:pl-12"
          >
            <div className="aspect-[4/5] overflow-hidden border border-border-subtle bg-bg-card">
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.1, ease: "easeOut" }}
                src="/dougga/dougga2.jpg" 
                alt={t('story.process.image_alt')}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>
          </motion.div>
        </section>

        {/* Terroir Section */}
        <section className="text-center space-y-24">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.h2 variants={fadeInUp} className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85]">
              {t('story.terroir.title')}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-text-muted text-xl leading-[1.8] font-medium max-w-2xl mx-auto">
              {t('story.terroir.description')}
            </motion.p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="relative h-[700px] overflow-hidden group border border-border-subtle"
          >
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              src="/story/story5.jpg" 
              className="w-full h-full object-cover transition-transform duration-1000"
              alt="Mediterranean Landscape"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
               <motion.span 
                 initial={{ y: 100, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 transition={{ duration: 1.2, delay: 0.5 }}
                 className="text-[12vw] font-black uppercase text-white/10 whitespace-nowrap select-none tracking-tighter"
               >
                 GOLD OF DOUGGA
               </motion.span>
            </div>
          </motion.div>
        </section>
      </div>

      {/* CTA Section */}
      <section className="py-32 bg-primary group overflow-hidden relative">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10"
        >
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase text-bg-page mb-12 leading-none">
            {t('home.contact_cta.title')}
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <a href="/shop" className="px-12 py-5 bg-bg-page text-primary font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300 shadow-xl">
              {t('hero.cta')}
            </a>
            <a href="/contact" className="text-bg-page font-bold uppercase tracking-widest border-b-2 border-bg-page pb-1 hover:opacity-70 transition-opacity">
              {t('home.contact_cta.button')}
            </a>
          </div>
        </motion.div>
        
        {/* Background Text Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-black text-black/5 uppercase select-none whitespace-nowrap pointer-events-none">
          OLEA OLEA OLEA
        </div>
      </section>
    </div>
  );
};

export default Story;
