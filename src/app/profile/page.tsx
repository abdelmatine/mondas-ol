import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../lib/hooks/redux';
import { logout } from '../../store/slices/authSlice';
import { Package, MapPin, User as UserIcon, CreditCard, ChevronRight, Heart, Percent, Star, Trash2, Edit3, Save } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Testimonial } from '../../lib/types';
import { toast } from 'sonner';

import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '../../lib/animations';

export const Profile = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const wishlistCount = useAppSelector(state => state.wishlist.itemIds.length);
  const [userTestimonial, setUserTestimonial] = useState<Testimonial | null>(null);
  const [isEditingTestimonial, setIsEditingTestimonial] = useState(false);
  const [testimonialText, setTestimonialText] = useState('');
  const [testimonialRating, setTestimonialRating] = useState(5);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchUserTestimonial = async () => {
      if (!user) return;
      try {
        const res = await fetch('/api/testimonials');
        const data: Testimonial[] = await res.json();
        const found = data.find(t => t.userId === user.id);
        if (found) {
          setUserTestimonial(found);
          setTestimonialText(found.text);
          setTestimonialRating(found.rating);
        }
      } catch (err) {
        console.error('Failed to fetch user testimonial', err);
      }
    };

    fetchUserTestimonial();
  }, [user]);

  const handleSaveTestimonial = async () => {
    if (!user) return;
    if (testimonialText.length < 10) {
      toast.error('Tell us more! Minimum 10 characters.');
      return;
    }
    
    setIsSaving(true);
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          userName: user.name,
          userRole: user.role === 'customer' ? t('home.testimonials.roles.dr', 'Nutrition Enthusiast') : 'Olea Partner',
          text: testimonialText,
          rating: testimonialRating
        })
      });
      const data = await res.json();
      setUserTestimonial(data);
      setIsEditingTestimonial(false);
      toast.success(t('common.continue', 'Saved!'));
    } catch (err) {
      toast.error('Failed to save.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteTestimonial = async () => {
    if (!userTestimonial) return;
    if (!confirm(t('home.testimonials.delete', 'Löschen?'))) return;

    try {
      await fetch(`/api/testimonials/${userTestimonial.id}`, { method: 'DELETE' });
      setUserTestimonial(null);
      setTestimonialText('');
      setIsEditingTestimonial(true);
      toast.info('Deleted.');
    } catch (err) {
      toast.error('Failed to delete.');
    }
  };

  const MOCK_ORDERS = [
    { id: 'ORD-12345', date: '12. April 2026', total: 63.49, status: 'geliefert', items: 2 },
    { id: 'ORD-12340', date: '01. April 2026', total: 34.99, status: 'geliefert', items: 1 }
  ];

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 lg:px-12 bg-bg-page overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16"
        >
          <div className="space-y-4">
            <motion.span variants={fadeInUp} className="text-primary font-bold uppercase tracking-widest text-[10px] block">{t('auth.welcome')}</motion.span>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">{t('profile.title')}</motion.h1>
          </div>
          <motion.div variants={fadeInUp} className="flex items-center gap-4">
            {user && (user.role === 'admin' || user.role === 'moderator') && (
              <Link 
                to="/admin/dashboard"
                className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline border border-primary/30 px-4 py-2 hover:bg-primary/5 transition-all"
              >
                Go to Dashboard
              </Link>
            )}
            <button 
              onClick={() => dispatch(logout())}
              className="text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-red-500 transition-colors border-b border-transparent hover:border-red-500 pb-1"
            >
              {t('profile.logout')}
            </button>
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-16">
          {/* Sidebar Nav */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-2"
          >
            {[
              { icon: Package, label: t('profile.orders', 'Orders'), active: true },
              { icon: Heart, label: `${t('nav.wishlist', 'Wishlist')} (${wishlistCount})`, active: false },
              { icon: Percent, label: t('profile.discounts', 'Premium Discounts'), active: false },
              { icon: UserIcon, label: t('profile.details', 'Profile Details'), active: false }
            ].map((item, i) => (
                  <motion.button 
                key={i}
                variants={fadeInUp}
                className={cn(
                   "w-full flex items-center justify-between p-4 text-[10px] font-bold uppercase tracking-widest transition-all",
                  item.active 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "bg-bg-card border border-border-subtle hover:bg-bg-page/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={16} />
                  {item.label}
                </div>
                <ChevronRight size={14} />
              </motion.button>
            ))}
          </motion.div>

          {/* Content */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-3 space-y-16"
          >
            {/* My Testimonial Section */}
            <motion.div variants={fadeInUp} className="border border-border-subtle p-8 space-y-8 bg-bg-card/50">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-primary font-bold uppercase tracking-widest text-[10px]">{t('home.testimonials.badge')}</span>
                  <h3 className="text-xl font-bold uppercase tracking-tighter">My Olea Story</h3>
                </div>
                {userTestimonial && !isEditingTestimonial && (
                  <div className="flex gap-2">
                     <button 
                      onClick={() => setIsEditingTestimonial(true)}
                      className="p-2 text-text-muted hover:text-primary transition-colors"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={handleDeleteTestimonial}
                      className="p-2 text-text-muted hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                )}
              </div>

              {(isEditingTestimonial || !userTestimonial) ? (
                <div className="space-y-6">
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star} 
                        onClick={() => setTestimonialRating(star)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star 
                          size={24} 
                          className={cn(star <= testimonialRating ? "text-primary" : "text-border-subtle")} 
                          fill={star <= testimonialRating ? "currentColor" : "none"} 
                        />
                      </button>
                    ))}
                  </div>
                  <textarea 
                    value={testimonialText}
                    onChange={(e) => setTestimonialText(e.target.value)}
                    placeholder={t('home.testimonials.placeholder')}
                    className="w-full bg-bg-page border border-border-subtle p-4 text-sm focus:ring-1 focus:ring-primary min-h-[120px]"
                  />
                  <button 
                    onClick={handleSaveTestimonial}
                    disabled={isSaving}
                    className="btn-mondas inline-flex items-center gap-2"
                  >
                    {isSaving ? <Save size={18} className="animate-pulse" /> : <Save size={18} />}
                    {t('home.testimonials.submit')}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                   <div className="flex gap-1 text-primary">
                    {[...Array(userTestimonial.rating)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-lg italic text-text-main leading-relaxed font-serif">
                    {userTestimonial.text}
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">
                    {t('profile.order_id', 'Submitted on')} {userTestimonial.date}
                  </p>
                </div>
              )}
            </motion.div>

            {/* Premium Discounts Banner */}
            <motion.div variants={fadeInUp} className="bg-primary/5 dark:bg-primary/10 border border-primary/20 p-8 flex items-center justify-between gap-8">
              <div className="space-y-2">
                <h4 className="text-lg font-bold uppercase tracking-tighter text-primary">{t('profile.premium_status', 'Olea Premium Status')}</h4>
                <p className="text-sm text-text-muted max-w-md">{t('profile.premium_desc', 'As a registered member, you have access to exclusive 10% discount on all seasonal sets.')}</p>
              </div>
              <div className="hidden md:block">
                <span className="text-4xl font-bold text-primary">{t('profile.discount_value', '10% OFF')}</span>
              </div>
            </motion.div>

            <motion.div variants={staggerContainer} className="space-y-8">
              <motion.h3 variants={fadeInUp} className="text-xl font-bold uppercase tracking-widest">{t('profile.orders')}</motion.h3>
              <div className="space-y-4">
                {MOCK_ORDERS.map((order, i) => (
                  <motion.div 
                    key={order.id}
                    variants={fadeInUp}
                    className="p-8 border border-border-subtle flex flex-col md:flex-row justify-between items-center gap-6 group hover:border-primary transition-colors cursor-pointer"
                  >
                    <div className="flex gap-12">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">{t('profile.order_id', 'Order ID')}</p>
                        <p className="font-bold text-sm tracking-widest">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">{t('checkout.date', 'Date')}</p>
                        <p className="font-bold text-sm">{order.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-12">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">{t('checkout.status', 'Status')}</p>
                        <p className="text-[10px] font-bold bg-primary/10 text-primary px-3 py-1 uppercase tracking-widest rounded-full">{order.status}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">{t('cart.total')}</p>
                        <p className="font-bold text-sm text-primary">{order.total.toLocaleString(undefined, { style: 'currency', currency: 'EUR' })}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="p-12 bg-bg-card border border-border-subtle">
               <h4 className="text-sm font-bold uppercase tracking-widest mb-4">{t('profile.details')}</h4>
               <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.email')}</label>
                    <p className="font-medium">{user?.email}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('profile.since', 'Member since')}</label>
                    <p className="font-medium">April 2026</p>
                  </div>
               </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
