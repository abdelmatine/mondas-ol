import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ChevronRight, MessageSquare, ChevronLeft, Quote, Leaf } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { TestimonialSkeleton, ProductCardSkeleton } from '../components/ui/Skeleton';
import { ElegantSeparator } from '../components/common/ElegantSeparator';
import { useAppSelector } from '../lib/hooks/redux';
import { useProducts } from '../lib/hooks/useProducts';
import { useTestimonials } from '../lib/hooks/useTestimonials';
import { fadeInUp, staggerContainer, fadeIn, scaleIn, slideInLeft, slideInRight } from '../lib/animations';
import { cn } from '../lib/utils';

export const Home = () => {
  const { t, i18n } = useTranslation();
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  const { products, loading: isLoadingProducts } = useProducts();
  const { testimonials, loading: isLoadingTestimonials } = useTestimonials();
  const [currentSlide, setCurrentSlide] = useState(0);
  const currentLang = i18n.language.slice(0, 2);

  const featuredProducts = products.filter(p => p.isFeatured);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(testimonials.length / (window.innerWidth >= 768 ? 3 : 1)));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(testimonials.length / (window.innerWidth >= 768 ? 3 : 1))) % Math.ceil(testimonials.length / (window.innerWidth >= 768 ? 3 : 1)));
  };

  return (
    <div className="overflow-x-hidden bg-bg-page text-text-main">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center px-6 lg:px-12 bg-bg-card overflow-hidden">
        <div className="absolute inset-0 opacity-60 overflow-hidden">
          <motion.img 
            initial={{ scale: 1.2 }}
            animate={{ 
              scale: 1,
              y: [0, -20, 0]
            }}
            transition={{ 
              scale: { duration: 2, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 10, repeat: Infinity, ease: "linear" }
            }}
            src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover"
            alt="Olive Grove"
          />
        </div>
        <div className="relative z-10 max-w-3xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">{t('hero.est', 'Est. 1924')} • {t('hero.premium_quality')}</motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
              {currentLang === 'de' ? (
                <>Essenz der <span className="text-primary italic font-serif font-normal">Natur</span> in jedem Tropfen</>
              ) : currentLang === 'en' ? (
                <>Essence of <span className="text-primary italic font-serif font-normal">Nature</span> in Every Drop</>
              ) : (
                t('hero.title')
              )}
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-text-muted mb-10 max-w-xl leading-relaxed">
              {t('hero.subtitle')}
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-mondas flex items-center gap-2">
                {t('hero.cta')} <ArrowRight size={18} />
              </Link>
              <Link to="/story" className="px-8 py-3 border border-border-subtle text-text-main font-medium hover:bg-text-main hover:text-bg-page transition-all uppercase tracking-widest text-sm">
                {t('hero.about', 'About Olea')}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ElegantSeparator icon={<Leaf size={20} />} bg="bg-bg-page" />

      {/* Story Section */}
      <section className="py-32 px-6 lg:px-12 bg-bg-page">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative group overflow-hidden"
          >
            <motion.img 
              animate={{
                y: [0, -15, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
              src="https://images.unsplash.com/photo-1590483734724-38618542283e?auto=format&fit=crop&q=80&w=800" 
              loading="lazy"
              className="w-full aspect-[4/5] object-cover rounded-sm grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              alt="Harvest"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 hidden xl:block w-64 h-64 border-8 border-primary/20 -z-10" />
          </motion.div>
          <motion.div 
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <span className="text-primary font-bold uppercase tracking-widest text-xs">{t('story.badge', 'The Tradition')}</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
              {currentLang === 'de' ? (
                <>Unsere <span className="text-primary italic font-serif font-normal">Tradition</span></>
              ) : currentLang === 'en' ? (
                <>Our <span className="text-primary italic font-serif font-normal">Tradition</span></>
              ) : (
                t('story.title')
              )}
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              {t('story.content')}
            </p>
            <Link to="/story" className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm group">
              {t('story.more')} <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <ElegantSeparator bg="bg-bg-card" />

      {/* Featured Products */}
      <section className="py-32 bg-bg-card px-6 lg:px-12">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-end gap-6"
        >
          <div className="space-y-4">
            <span className="text-primary font-bold uppercase tracking-widest text-xs">{t('shop.badge')}</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
              {currentLang === 'de' ? (
                <><span className="text-primary italic font-serif font-normal">Gold</span> der Erde</>
              ) : currentLang === 'en' ? (
                <>Earth's <span className="text-primary italic font-serif font-normal">Gold</span></>
              ) : (
                t('shop.title')
              )}
            </h2>
          </div>
          <Link to="/shop" className="btn-mondas">{t('cart.continue_shopping')}</Link>
        </motion.div>
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {isLoadingProducts ? (
            [...Array(3)].map((_, i) => <ProductCardSkeleton key={i} />)
          ) : (
            featuredProducts.map(product => (
              <motion.div key={product.id} variants={fadeInUp}>
                <ProductCard product={product} />
              </motion.div>
            ))
          )}
        </motion.div>
      </section>

      <ElegantSeparator icon={<Star size={18} />} bg="bg-bg-page" />

      {/* Testimonials */}
      <section className="py-32 px-6 lg:px-12 bg-bg-page overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-7xl mx-auto mb-24 relative"
        >
          <div className="text-center">
            <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block underline decoration-primary decoration-4 underline-offset-8 decoration-skip-ink-none">{t('home.testimonials.badge')}</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">{t('home.testimonials.title')}</h2>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto relative px-4">
          {isLoadingTestimonials ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => <TestimonialSkeleton key={i} />)}
            </div>
          ) : (
            <>
              <div className="relative overflow-hidden">
                <motion.div 
                  className="flex gap-8"
                  animate={{ x: `calc(-${currentSlide * 100}% - ${currentSlide * 2}rem)` }}
                  transition={{ type: 'spring', damping: 25, stiffness: 80 }}
                >
                  {testimonials.map((item) => (
                    <div 
                      key={item.id}
                      className="min-w-full md:min-w-[calc(33.333%-1.33rem)] p-12 border border-border-subtle space-y-8 bg-bg-card group relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-700" />
                      <Quote className="absolute top-6 right-6 text-primary/5 w-16 h-16 -rotate-12 transition-transform duration-1000 group-hover:rotate-0" />
                      <div className="flex gap-1 text-primary">
                        {[...Array(item.rating)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                      </div>
                      <p className="text-xl italic text-text-main leading-relaxed relative z-10 font-serif">
                        "{item.text}"
                      </p>
                      <div className="flex items-center gap-5 pt-4">
                        <div className="w-14 h-14 rounded-full bg-border-subtle flex items-center justify-center overflow-hidden border-2 border-transparent group-hover:border-primary transition-colors duration-500">
                          {item.userId.startsWith('system') ? (
                             <div className="w-full h-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xl">
                               {item.userName.charAt(0)}
                             </div>
                          ) : (
                            <div className="w-full h-full bg-text-main text-bg-page flex items-center justify-center">
                              <Quote size={24} />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-sm uppercase tracking-[0.2em] text-text-main">{item.userName}</p>
                          <p className="text-[10px] text-text-muted font-bold uppercase tracking-[0.1em] mt-1">{item.userRole}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Centered Navigation Buttons */}
              <div className="flex justify-center items-center gap-8 mt-16">
                <motion.button 
                  whileHover={{ scale: 1.1, x: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevSlide}
                  className="w-14 h-14 rounded-full border border-border-subtle flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-700 bg-bg-card/50 backdrop-blur-sm group"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={28} strokeWidth={1.2} className="group-hover:-translate-x-1 transition-transform duration-500" />
                </motion.button>

                <div className="flex gap-2">
                  {[...Array(Math.ceil(testimonials.length / (window.innerWidth >= 768 ? 3 : 1)))].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={cn(
                        "h-1 transition-all duration-500",
                        currentSlide === i ? "w-8 bg-primary" : "w-4 bg-border-subtle hover:bg-primary/40"
                      )}
                    />
                  ))}
                </div>

                <motion.button 
                  whileHover={{ scale: 1.1, x: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextSlide}
                  className="w-14 h-14 rounded-full border border-border-subtle flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-700 bg-bg-card/50 backdrop-blur-sm group"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={28} strokeWidth={1.2} className="group-hover:translate-x-1 transition-transform duration-500" />
                </motion.button>
              </div>
            </>
          )}
        </div>

        {isAuthenticated && (
          <div className="max-w-xl mx-auto mt-24 text-center">
             <Link 
              to="/profile" 
              className="btn-mondas inline-flex items-center gap-2"
            >
              <MessageSquare size={18} />
              {t('home.testimonials.add_title')}
            </Link>
          </div>
        )}
      </section>

      {/* Contact Section Preview */}
      <section className="py-32 bg-primary text-primary-foreground overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24 items-center relative z-10">
          <motion.div 
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-none uppercase text-primary-foreground">{t('home.contact_cta.title')}</h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-md">{t('home.contact_cta.desc')}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 font-bold uppercase tracking-widest hover:bg-text-main hover:text-bg-page transition-all shadow-xl">
              {t('home.contact_cta.button')} <MessageSquare size={18} />
            </Link>
          </motion.div>
          <motion.div 
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="bg-primary-foreground/10 backdrop-blur-md p-10 border border-primary-foreground/20"
          >
            <div className="space-y-8 h-full flex flex-col justify-center">
              <div>
                <h4 className="font-bold uppercase tracking-widest text-[10px] mb-3 text-primary-foreground/60">{t('common.location', 'Location')}</h4>
                <p className="text-2xl font-bold tracking-tight text-primary-foreground">{t('contact.info.location_detail', 'Messinia, Peloponnese, Greece')}</p>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-[10px] mb-3 text-primary-foreground/60">{t('common.phone', 'Phone')}</h4>
                <p className="text-2xl font-bold tracking-tight text-primary-foreground">+30 27210 12345</p>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-[10px] mb-3 text-primary-foreground/60">{t('common.email', 'Email')}</h4>
                <p className="text-2xl font-bold tracking-tight text-primary-foreground">hello@olea-oil.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
