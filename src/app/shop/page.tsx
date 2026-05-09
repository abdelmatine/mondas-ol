import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductCardSkeleton } from '../../components/ui/Skeleton';
import { useProducts } from '../../lib/hooks/useProducts';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '../../lib/animations';

export const Shop = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const { products, loading: isLoading } = useProducts();

  const categories = ['all', 'premium', 'extra-virgin', 'infusions', 'sets'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.de.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.name.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.name.fr.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.name.ar.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 lg:px-12 bg-bg-page text-text-main">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8 mb-16"
        >
      <div className="max-w-7xl mx-auto text-center mb-24">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block underline decoration-primary decoration-4 underline-offset-8 decoration-skip-ink-none">{t('shop.badge')}</motion.span>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6">{t('shop.title')}</motion.h1>
          <motion.p variants={fadeInUp} className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
            {t('gallery.subtitle', 'A visual journey through our groves, traditions, and the golden essence of our labor.')}
          </motion.p>
        </motion.div>
      </div>

          <motion.div variants={fadeInUp} className="flex flex-col lg:flex-row justify-between items-center gap-6 border-y border-border-subtle py-6">
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input 
                type="text" 
                placeholder={t('shop.search')}
                className="w-full bg-bg-card border-none px-12 py-3 text-sm focus:ring-1 focus:ring-primary rounded-sm text-text-main"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-sm",
                    selectedCategory === cat 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                      : "bg-bg-card border border-transparent hover:border-primary text-text-main"
                  )}
                >
                  {t(`shop.categories.${cat}`)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
                <SlidersHorizontal size={14} /> {t('shop.sortBy')}
              </span>
              <select 
                className="bg-transparent text-xs font-bold uppercase tracking-widest focus:outline-none border-none py-1 cursor-pointer text-text-main"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="featured" className="bg-bg-card">{t('shop.sortOptions.featured')}</option>
                <option value="price-asc" className="bg-bg-card">{t('shop.sortOptions.price_asc')}</option>
                <option value="price-desc" className="bg-bg-card">{t('shop.sortOptions.price_desc')}</option>
              </select>
            </div>
          </motion.div>
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12"
          >
            {filteredProducts.map(product => (
              <motion.div key={product.id} variants={fadeInUp}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-24 space-y-4">
            <p className="text-xl font-medium">{t('shop.no_results')}</p>
            <button 
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-primary font-bold uppercase tracking-widest text-sm hover:underline"
            >
              {t('shop.reset_filters')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
