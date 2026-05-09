import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, Share2, ShieldCheck, Truck, RotateCcw, Star } from 'lucide-react';
import { toast } from 'sonner';
import { MOCK_PRODUCTS } from '../../../data/products';
import { useAppDispatch, useAppSelector } from '../../../lib/hooks/redux';
import { addItem } from '../../../store/slices/cartSlice';
import { toggleWishlist } from '../../../store/slices/wishlistSlice';
import { Language } from '../../../lib/types';
import { cn } from '../../../lib/utils';
import { ProductCard } from '../../../components/product/ProductCard';
import { ButtonLoader } from '../../../components/common/Loaders';
import { Skeleton, ProductCardSkeleton } from '../../../components/ui/Skeleton';
import { fadeInUp, staggerContainer, fadeIn, scaleIn } from '../../../lib/animations';

export const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language.slice(0, 2) as Language;
  
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const isInWishlist = useAppSelector(state => state.wishlist.itemIds.includes(id || ''));

  const [currentImage, setCurrentImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Scroll to top on id change
    window.scrollTo(0, 0);
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [id]);

  if (!product && !isLoading) return <div className="py-24 text-center">{t('product.not_found')}</div>;

  const handleAddToCart = async () => {
    setIsAdding(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    for(let i = 0; i < quantity; i++) dispatch(addItem(product!));
    toast.success(t('common.addedToCart', 'Zum Warenkorb hinzugefügt!'));
    setIsAdding(false);
  };

  const relatedProducts = MOCK_PRODUCTS.filter(p => product ? p.id !== product.id : true).slice(0, 3);

  if (isLoading) {
    return (
      <div className="min-h-screen pb-24 bg-bg-page">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="py-8"><Skeleton className="h-4 w-48" /></div>
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <Skeleton className="aspect-square w-full" />
            <div className="space-y-8">
              <div className="space-y-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-6 w-32" />
              </div>
              <Skeleton className="h-10 w-24" />
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
              <div className="flex gap-4">
                <Skeleton className="h-12 w-24" />
                <Skeleton className="h-12 flex-grow" />
                <Skeleton className="h-12 w-12" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const prod = product!; // Safe because of loading check

  return (
    <div className="min-h-screen pb-24 bg-bg-page text-text-main">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Breadcrumbs */}
        <nav className="py-8 flex gap-2 text-[10px] font-bold uppercase tracking-widest text-text-muted">
          <Link to="/" className="hover:text-primary">{t('nav.home')}</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary">{t('nav.shop')}</Link>
          <span>/</span>
          <span className="text-text-main">{prod.name[currentLang]}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Gallery */}
          <motion.div 
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <div className="relative aspect-square overflow-hidden bg-bg-card group">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImage}
                  src={prod.images[currentImage]}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              </AnimatePresence>
              
              {prod.images.length > 1 && (
                <>
                  <button 
                    onClick={() => setCurrentImage(prev => (prev - 1 + prod.images.length) % prod.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-bg-card/80 text-text-main rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    onClick={() => setCurrentImage(prev => (prev + 1) % prod.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-bg-card/80 text-text-main rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {prod.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={cn(
                    "aspect-square overflow-hidden border-2 transition-all",
                    currentImage === idx ? "border-primary" : "border-border-subtle opacity-50 hover:opacity-100"
                  )}
                >
                  <img src={img} className="w-full h-full object-cover group-hover:scale-105" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            <motion.div variants={fadeInUp} className="space-y-2 mb-8">
              <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-widest text-[10px] block">{t(`shop.categories.${prod.category}`)}</motion.span>
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">{prod.name[currentLang]}</motion.h1>
              <motion.div variants={fadeInUp} className="flex items-center gap-4">
                <div className="flex gap-1 text-primary">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < Math.floor(prod.rating) ? "currentColor" : "none"} />)}
                </div>
                <span className="text-xs text-text-muted font-medium">({prod.reviewsCount} {t('product.tabs.reviews')})</span>
              </motion.div>
            </motion.div>

            <motion.p variants={fadeInUp} className="text-3xl font-bold text-primary mb-8 px-1">
              {prod.price.toLocaleString(undefined, { style: 'currency', currency: 'EUR' })}
            </motion.p>

            <motion.p variants={fadeInUp} className="text-text-muted leading-[1.8] mb-12 text-sm max-w-lg">
              {prod.description[currentLang]}
            </motion.p>

            {/* Actions */}
            <motion.div variants={fadeInUp} className="space-y-6 mb-12">
              <div className="flex gap-4">
                <div className="flex items-center border border-border-subtle bg-bg-card">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-bg-page transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-bg-page transition-colors"
                  >
                    +
                  </button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className="flex-grow btn-mondas flex items-center justify-center gap-2 min-h-[50px] shadow-lg shadow-primary/10"
                >
                  {isAdding ? <ButtonLoader /> : t('common.addToCart')}
                </button>
                <button 
                  onClick={() => dispatch(toggleWishlist(prod.id))}
                  className={cn(
                    "px-4 border border-border-subtle transition-all duration-300 bg-bg-card hover:border-primary",
                    isInWishlist ? "text-red-500 bg-red-50/10" : "hover:text-primary text-text-muted"
                  )}
                >
                  <Heart size={20} fill={isInWishlist ? "currentColor" : "none"} />
                </button>
              </div>
            </motion.div>

            {/* Benefits */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-border-subtle">
              {[
                { icon: <Truck size={24} />, label: t('checkout.fast_shipping', 'Fast Shipping') },
                { icon: <ShieldCheck size={24} />, label: t('checkout.secure_payment', 'Secure Payment') },
                { icon: <RotateCcw size={24} />, label: t('checkout.returns', '30 Day Returns') }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex flex-col items-center text-center gap-2 text-primary">
                  {item.icon}
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Tabs Section */}
        <div className="mt-32">
          <div className="flex border-b border-border-subtle overflow-x-auto">
            {[
              { id: 'desc', label: t('product.tabs.description') },
              { id: 'specs', label: t('product.tabs.specs') },
              { id: 'reviews', label: `${t('product.tabs.reviews')} (${prod.reviewsCount})` }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-all relative",
                  activeTab === tab.id ? "text-primary border-b-2 border-primary" : "text-text-muted hover:text-text-main"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="py-12 px-2 max-w-3xl">
            {activeTab === 'desc' && (
              <div className="prose dark:prose-invert max-w-none text-text-muted leading-[1.8] space-y-6">
                <p>{prod.description[currentLang]}</p>
              </div>
            )}
            {activeTab === 'specs' && (
              <div className="space-y-4">
                {[
                  { label: t('product.specs.origin'), value: 'Peloponnes, Griechenland' },
                  { label: t('product.specs.variety'), value: '100% Koroneiki' },
                  { label: t('product.specs.acidity'), value: '< 0.3%' },
                  { label: t('product.specs.harvest'), value: 'Oktober - November' }
                ].map((spec, i) => (
                  <div key={i} className="flex justify-between py-3 border-b border-border-subtle">
                    <span className="text-xs uppercase font-bold text-text-muted tracking-widest">{spec.label}</span>
                    <span className="text-sm font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="text-center py-12">
                <Star size={32} className="mx-auto mb-4 text-border-subtle" />
                <p className="text-text-muted italic font-bold text-[10px] uppercase tracking-widest">{t('product.no_reviews', 'No reviews yet.')}</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-32"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold tracking-tighter uppercase mb-12">{t('product.related')}</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {relatedProducts.map(p => (
              <motion.div key={p.id} variants={fadeInUp}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
