import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { useGallery } from '../../lib/hooks/useGallery';
import { fadeInUp, staggerContainer, fadeIn, scaleIn } from '../../lib/animations';
import { Language } from '../../lib/types';
import { Eye, X } from 'lucide-react';

export const Gallery = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.slice(0, 2) as Language;
  const { images, loading } = useGallery();
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 lg:px-12 bg-bg-page text-text-main">
      <div className="max-w-7xl mx-auto text-center mb-24">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block underline decoration-primary decoration-4 underline-offset-8 decoration-skip-ink-none">Mondas</motion.span>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6">{t('nav.gallery', 'Gallery')}</motion.h1>
          <motion.p variants={fadeInUp} className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
            {t('gallery.subtitle', 'A visual journey through our groves, traditions, and the golden essence of our labor.')}
          </motion.p>
        </motion.div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-square bg-bg-card animate-pulse" />
          ))}
        </div>
      ) : (
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {images.map((image) => (
            <motion.div
              key={image.id}
              variants={scaleIn}
              className="group relative aspect-square overflow-hidden bg-bg-card cursor-pointer"
              onClick={() => setSelectedImage(image.url)}
            >
              <img 
                src={image.url} 
                alt={image.title[currentLang]} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="text-white text-center p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <Eye className="mx-auto mb-2" size={32} />
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em]">{image.title[currentLang]}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-8 right-8 text-white z-[110]"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </motion.button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              src={selectedImage}
              className="max-w-full max-h-full object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
