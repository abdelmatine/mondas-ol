import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, ShoppingBasket, ArrowRight, Minus, Plus } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../lib/hooks/redux';
import { removeItem, updateQuantity } from '../../store/slices/cartSlice';
import { Language } from '../../lib/types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { ButtonLoader } from '../../components/common/Loaders';

import { fadeInUp, staggerContainer, scaleIn } from '../../lib/animations';

export const Cart = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const currentLang = i18n.language.slice(0, 2) as Language;
  const [isNavigating, setIsNavigating] = React.useState(false);
  
  const items = useAppSelector(state => state.cart.items);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    setIsNavigating(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="min-h-[70vh] flex flex-col items-center justify-center space-y-8 px-6"
      >
        <motion.div variants={scaleIn} className="w-24 h-24 bg-bg-card rounded-full flex items-center justify-center border border-border-subtle">
          <ShoppingBasket size={40} className="text-border-subtle" />
        </motion.div>
        <div className="text-center space-y-2">
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold tracking-tighter uppercase">{t('cart.empty')}</motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted max-w-xs mx-auto text-sm leading-relaxed">
            {t('cart.empty_desc')}
          </motion.p>
        </div>
        <motion.div variants={fadeInUp}>
          <Link to="/shop" className="btn-mondas">
            {t('cart.continue_shopping')}
          </Link>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 lg:px-12 bg-bg-page overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-16"
        >
          {t('common.cart')}
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-16">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2 space-y-8 border-t border-border-subtle"
          >
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div 
                  key={item.id}
                  variants={fadeInUp}
                  layout
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.95, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex gap-6 py-8 border-b border-border-subtle group bg-bg-page"
                >
                  <div className="w-24 h-32 md:w-32 md:h-40 bg-bg-card overflow-hidden border border-border-subtle">
                    <img src={item.images[0]} className="w-full h-full object-cover" alt={item.name[currentLang]} />
                  </div>
                  <div className="flex-grow flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1 block">
                          {item.category}
                        </span>
                        <Link to={`/product/${item.id}`} className="text-lg font-bold uppercase hover:text-primary transition-colors">
                          {item.name[currentLang]}
                        </Link>
                      </div>
                      <button 
                        onClick={() => dispatch(removeItem(item.id))}
                        className="text-text-muted hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex items-center border border-border-subtle">
                        <button 
                          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                          className="px-3 py-1 hover:bg-bg-page transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-bold text-sm tracking-widest">{item.quantity}</span>
                        <button 
                          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                          className="px-3 py-1 hover:bg-bg-page transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="font-bold text-primary">
                        {(item.price * item.quantity).toLocaleString(undefined, { style: 'currency', currency: 'EUR' })}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="lg:sticky lg:top-32 h-fit bg-bg-card p-8 border border-border-subtle space-y-8">
            <h3 className="text-xl font-bold uppercase tracking-widest border-b border-border-subtle pb-4">{t('cart.summary')}</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted font-medium uppercase tracking-widest text-[10px]">{t('cart.subtotal')}</span>
                <span className="font-bold">{totalPrice.toLocaleString(undefined, { style: 'currency', currency: 'EUR' })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted font-medium uppercase tracking-widest text-[10px]">{t('cart.shipping')}</span>
                <span className="font-bold">{t('cart.free')}</span>
              </div>
              <div className="pt-4 border-t border-border-subtle flex justify-between">
                <span className="font-bold uppercase tracking-widest text-xs">{t('cart.total')}</span>
                <span className="text-2xl font-bold text-primary">{totalPrice.toLocaleString(undefined, { style: 'currency', currency: 'EUR' })}</span>
              </div>
            </div>

            <p className="text-[10px] text-text-muted text-center italic">{t('cart.tax_notice')}</p>

            <button 
              onClick={handleCheckout}
              disabled={isNavigating}
              className="btn-mondas w-full flex items-center justify-center gap-2 group min-h-[50px]"
            >
              {isNavigating ? <ButtonLoader /> : (
                <>
                  {t('common.checkout')} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            <div className="pt-4 flex flex-col gap-3">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-not-allowed mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
