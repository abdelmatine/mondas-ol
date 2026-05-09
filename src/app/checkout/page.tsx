import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '../../lib/hooks/redux';
import { clearCart } from '../../store/slices/cartSlice';
import { CreditCard, Truck, Receipt, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';
import { ButtonLoader } from '../../components/common/Loaders';

const checkoutSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  zip: z.string().min(5, 'ZIP is required'),
  country: z.string().min(1, 'Country is required'),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

import { motion, AnimatePresence } from 'motion/react';
import { fadeInUp, staggerContainer } from '../../lib/animations';

export const Checkout = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.startsWith('de') ? 'de' : i18n.language.startsWith('ar') ? 'ar' : i18n.language.startsWith('fr') ? 'fr' : 'en';
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(state => state.cart);
  const totalPriceValue = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const { isAuthenticated } = useAppSelector(state => state.auth);
  const [step, setStep] = useState<1 | 2>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutFormData) => {
    if (step === 1) {
      setStep(2);
      window.scrollTo(0, 0);
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    toast.success(t('checkout.success', 'Order placed successfully!'));
    dispatch(clearCart());
    navigate('/');
  };

  if (items.length === 0) {
    return <div className="py-24 text-center">{t('cart.empty')}</div>;
  }

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 lg:px-12 bg-bg-page overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {!isAuthenticated && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-4 bg-primary/5 border border-primary/20 flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              {t('checkout.guest_notice', 'Sign in to access your order history, wishlist and exclusive member discounts!')}
            </p>
            <Link to="/auth" className="text-[10px] font-bold uppercase tracking-widest bg-primary text-white px-6 py-2 hover:brightness-110 transition-colors">
              {t('common.login')}
            </Link>
          </motion.div>
        )}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center mb-16"
        >
          <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-8 text-center leading-none">{t('common.checkout')}</motion.h1>
          
          <motion.div variants={fadeInUp} className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em]">
            <span className={cn(step === 1 ? "text-primary" : "text-border-subtle")}>{t('checkout.steps.shipping')}</span>
            <div className="w-12 h-[1px] bg-border-subtle" />
            <span className={cn(step === 2 ? "text-primary" : "text-border-subtle")}>{t('checkout.steps.payment')}</span>
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-24">
          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-3 space-y-12">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <h3 className="text-xl font-bold uppercase tracking-widest flex items-center gap-3">
                    <Truck size={20} className="text-primary" /> {t('checkout.address_title')}
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.name')}</label>
                      <input {...register('firstName')} className="w-full bg-bg-card border border-border-subtle px-4 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm transition-all" />
                      {errors.firstName && <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('profile.last_name', 'Last Name')}</label>
                      <input {...register('lastName')} className="w-full bg-bg-card border border-border-subtle px-4 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm transition-all" />
                      {errors.lastName && <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{errors.lastName.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.email')}</label>
                    <input {...register('email')} type="email" className="w-full bg-bg-card border border-border-subtle px-4 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm transition-all" />
                    {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{errors.email.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('profile.addresses')}</label>
                    <input {...register('address')} className="w-full bg-bg-card border border-border-subtle px-4 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm transition-all" />
                    {errors.address && <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{errors.address.message}</p>}
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('checkout.city', 'City')}</label>
                      <input {...register('city')} className="w-full bg-bg-card border border-border-subtle px-4 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('checkout.zip', 'ZIP')}</label>
                      <input {...register('zip')} className="w-full bg-bg-card border border-border-subtle px-4 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('checkout.country', 'Country')}</label>
                      <input {...register('country')} className="w-full bg-bg-card border border-border-subtle px-4 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm transition-all" />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="space-y-8">
                    <h3 className="text-xl font-bold uppercase tracking-widest flex items-center gap-3">
                      <CreditCard size={20} className="text-primary" /> {t('checkout.payment_title')}
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <label className="relative flex items-center gap-4 p-6 border-2 border-primary bg-primary/5 cursor-pointer transition-all">
                        <CreditCard className="text-primary" />
                        <div className="flex-grow">
                          <p className="font-bold text-sm uppercase tracking-widest">{t('checkout.payment_options.card', 'Credit Card')}</p>
                          <p className="text-[10px] text-text-muted">Visa, Mastercard, AMEX</p>
                        </div>
                        <CheckCircle size={16} className="text-primary" />
                      </label>
                      <label className="relative flex items-center gap-4 p-6 border border-border-subtle opacity-50 cursor-not-allowed grayscale">
                        <div className="flex-grow">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" />
                        </div>
                        <div className="w-4 h-4 rounded-full border border-border-subtle" />
                      </label>
                    </div>
                  </div>

                  <div className="p-8 bg-bg-card border border-border-subtle space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold">
                      <ShieldCheck size={20} />
                      <span className="text-[10px] uppercase tracking-widest">{t('checkout.secure_connection', 'Secure Connection')}</span>
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">{t('checkout.gdpr_notice', 'Your data is securely encrypted and not stored on our servers. We strictly adhere to GDPR regulations.')}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-12 border-t border-border-subtle flex justify-between">
              {step === 2 ? (
                <button type="button" onClick={() => setStep(1)} className="text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-primary transition-colors">
                  {t('checkout.back_to_shipping', 'Back to Shipping')}
                </button>
              ) : (
                <div />
              )}
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                disabled={isSubmitting}
                className="btn-mondas flex items-center gap-3 shadow-lg shadow-primary/10"
              >
                {isSubmitting ? <ButtonLoader /> : (step === 1 ? t('checkout.buttons.next', 'Continue to Payment') : t('checkout.buttons.confirm', 'Complete Order'))}
                {!isSubmitting && <ArrowRight size={18} />}
              </motion.button>
            </div>
          </form>

          {/* Side Summary */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2 space-y-12"
          >
            <motion.div variants={fadeInUp} className="bg-bg-card p-8 border border-border-subtle space-y-8">
              <h3 className="text-sm font-bold uppercase tracking-widest border-b border-border-subtle pb-4">{t('cart.summary')}</h3>
              
              <div className="space-y-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 bg-bg-page shrink-0 overflow-hidden">
                      <img src={item.images[0]} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow flex flex-col justify-center">
                      <p className="text-xs font-bold uppercase">{item.name[currentLang]}</p>
                      <p className="text-[10px] text-text-muted">{item.quantity}x • {item.price.toLocaleString(undefined, { style: 'currency', currency: 'EUR' })}</p>
                    </div>
                    <p className="text-xs font-bold self-center">{(item.price * item.quantity).toLocaleString(undefined, { style: 'currency', currency: 'EUR' })}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-border-subtle">
                <div className="flex justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('cart.total')}</span>
                  <span className="text-2xl font-bold tracking-tighter text-primary">{totalPriceValue.toLocaleString(undefined, { style: 'currency', currency: 'EUR' })}</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="flex items-start gap-4">
                <Receipt size={18} className="text-primary mt-1" />
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase">{t('checkout.invoice_title', 'Invoice')}</p>
                  <p className="text-[10px] text-text-muted">{t('checkout.invoice_desc', 'You will receive a confirmation and invoice via email after ordering.')}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
