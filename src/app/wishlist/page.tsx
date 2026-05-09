import React from 'react';
import { useTranslation } from 'react-i18next';
import { MOCK_PRODUCTS } from '../../data/products';
import { useAppSelector } from '../../lib/hooks/redux';
import { ProductCard } from '../../components/product/ProductCard';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { motion } from 'motion/react';
import { fadeInUp, staggerContainer, scaleIn } from '../../lib/animations';

export const Wishlist = () => {
  const { t } = useTranslation();
  const itemIds = useAppSelector(state => state.wishlist.itemIds);
  const wishlistItems = MOCK_PRODUCTS.filter(p => itemIds.includes(p.id));

  if (wishlistItems.length === 0) {
    return (
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="min-h-[70vh] flex flex-col items-center justify-center space-y-8 px-6"
      >
        <motion.div variants={scaleIn} className="w-24 h-24 bg-bg-card rounded-full flex items-center justify-center border border-border-subtle">
          <ShoppingBag size={40} className="text-border-subtle" />
        </motion.div>
        <div className="text-center space-y-2">
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold tracking-tighter uppercase">{t('wishlist.empty')}</motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted max-w-xs mx-auto text-sm leading-relaxed">
            {t('wishlist.empty_desc')}
          </motion.p>
        </div>
        <motion.div variants={fadeInUp}>
          <Link to="/shop" className="btn-mondas">
            {t('wishlist.find_favorites', 'Find Favorites')}
          </Link>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 lg:px-12 bg-bg-page">
      <div className="max-w-7xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-16"
        >
          {t('nav.wishlist')}
        </motion.h1>
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {wishlistItems.map(product => (
            <motion.div key={product.id} variants={fadeInUp}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
