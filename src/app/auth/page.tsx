import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User as UserIcon, ArrowRight, Github, Chrome } from 'lucide-react';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '../../lib/hooks/redux';
import { setUser } from '../../store/slices/authSlice';
import { ButtonLoader } from '../../components/common/Loaders';
import { cn } from '../../lib/utils';
import { scaleIn } from '../../lib/animations';
import { User, UserRole } from '../../lib/types/user';

const authSchema = z.object({
  email: z.string().email('Ungültige E-Mail Adresse'),
  password: z.string().min(6, 'Passwort muss mindestens 6 Zeichen haben'),
  name: z.string().min(2, 'Name ist erforderlich').optional(),
});

type AuthFormData = z.infer<typeof authSchema>;

export const Auth = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(state => state.cart.items);
  
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (data: AuthFormData) => {
    setLoading(true);
    try {
      // Mock delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const role = data.email === 'admin@dougga.com' 
        ? UserRole.ADMIN 
        : data.email === 'mod@dougga.com' 
          ? UserRole.MODERATOR 
          : UserRole.CUSTOMER;
      
      const mockUser: User = {
        id: 'u1',
        email: data.email,
        name: data.email.split('@')[0],
        role,
        orders: [],
        wishlist: []
      };
      
      dispatch(setUser(mockUser));
      toast.success(mode === 'login' ? 'Willkommen zurück!' : 'Konto erfolgreich erstellt!');
      
      if (role === UserRole.ADMIN || role === UserRole.MODERATOR) {
        navigate('/admin/dashboard');
      } else {
        if (cartItems.length > 0) {
          navigate('/cart');
        } else {
          navigate('/shop');
        }
      }
    } catch (err) {
      toast.error('Ein Fehler ist aufgetreten.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-24 bg-bg-page text-text-main">
      <motion.div 
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        <div className="bg-bg-card border border-border-subtle p-8 md:p-12 shadow-xl shadow-primary/5">
          <div className="flex flex-col items-center mb-10 text-center">
            <span className="text-primary font-bold uppercase tracking-widest text-[10px] mb-4">{t('auth.club', 'The Olea Club')}</span>
            <h1 className="text-3xl font-bold tracking-tighter uppercase mb-4">
              {mode === 'login' ? t('auth.welcome', 'Welcome back') : t('auth.create_account', 'Create Account')}
            </h1>
            <p className="text-xs text-text-muted tracking-wide">
              {mode === 'login' ? t('auth.login_desc', 'Please login to continue.') : t('auth.register_desc', 'Join our exclusive community.')}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <AnimatePresence mode="wait">
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.name', 'Name')}</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted/50" size={16} />
                    <input 
                      {...register('name')}
                      className="w-full bg-bg-page border border-border-subtle px-12 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm"
                      placeholder={t('auth.placeholders.name', 'Your Name')}
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-[10px] font-bold">{errors.name.message}</p>}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.email')}</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted/50" size={16} />
                <input 
                  {...register('email')}
                  type="email"
                  className="w-full bg-bg-page border border-border-subtle px-12 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm"
                  placeholder="name@email.com"
                />
              </div>
              {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.password')}</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted/50" size={16} />
                <input 
                  {...register('password')}
                  type="password"
                  className="w-full bg-bg-page border border-border-subtle px-12 py-3 text-sm focus:ring-1 focus:ring-primary h-[50px] rounded-sm"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="text-red-500 text-[10px] font-bold uppercase">{errors.password.message}</p>}
              {mode === 'login' && (
                <div className="text-right">
                  <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline">{t('auth.forgot_password', 'Forgot Password?')}</button>
                </div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-mondas flex items-center justify-center gap-3"
            >
              {loading ? <ButtonLoader /> : (mode === 'login' ? t('common.login') : t('auth.register', 'Register'))}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-12 text-center relative">
            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-border-subtle" />
            <span className="relative z-10 bg-bg-card px-4 text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('auth.or_with', 'Or continue with')}</span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 border border-border-subtle hover:bg-bg-page transition-colors rounded-sm">
              <Chrome size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 border border-border-subtle hover:bg-bg-page transition-colors rounded-sm">
              <Github size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">GitHub</span>
            </button>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-text-muted font-medium">
              {mode === 'login' ? t('auth.no_account', 'No account?') : t('auth.have_account', 'Already a member?')}
              <button 
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="ml-2 font-bold text-primary uppercase text-xs tracking-widest hover:underline"
              >
                {mode === 'login' ? t('auth.register_now', 'Register now') : t('auth.login_now', 'Login now')}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
