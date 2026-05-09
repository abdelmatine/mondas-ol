import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Heart, User, Globe, Menu, X, LogOut } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../lib/hooks/redux';
import { logout } from '../../store/slices/authSlice';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from '../../context/ThemeContext';

import { Logo } from './Logo';

export const Header = () => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  
  const langTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLangEnter = () => {
    if (langTimeout.current) clearTimeout(langTimeout.current);
    setIsLangOpen(true);
  };

  const handleLangLeave = () => {
    langTimeout.current = setTimeout(() => {
      setIsLangOpen(false);
    }, 300);
  };
  
  const cartCount = useAppSelector(state => state.cart.items.reduce((acc, item) => acc + item.quantity, 0));
  const wishlistCount = useAppSelector(state => state.wishlist.itemIds.length);
  const { isAuthenticated, user } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const setBrandTheme = (color: string) => {
    document.documentElement.style.setProperty('--brand-primary', color);
  };



  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/shop', label: t('nav.shop') },
    { to: '/gallery', label: t('nav.gallery', 'Gallery') },
    { to: '/story', label: t('nav.story') },
    { to: '/blog', label: t('nav.blog') },
    { to: '/contact', label: t('nav.contact') },
  ];

  if (isAuthenticated && user && (user.role === 'admin' || user.role === 'moderator')) {
    navLinks.push({ to: '/admin/dashboard', label: t('nav.dashboard', 'Dashboard') });
  }

  const handleLogoClick = (e: React.MouseEvent) => {
    if (window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12 font-sans border-b",
          isScrolled 
            ? "py-4 bg-bg-nav/90 backdrop-blur-md border-primary/30 shadow-[0_4px_30px_rgba(160,149,104,0.1)]" 
            : "py-8 bg-transparent border-primary/10"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={handleLogoClick} className="flex items-center">
            <Logo />
          </Link>
  
          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) => cn(
                    "text-xs font-bold tracking-[0.2em] transition-all hover:text-primary uppercase relative group py-2",
                    isActive ? "text-primary" : "text-text-main opacity-80 hover:opacity-100"
                  )}
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span className={cn(
                        "absolute bottom-0 left-0 h-[1px] bg-primary transition-all duration-700 group-hover:w-full",
                        isActive ? "w-full" : "w-0"
                      )} />
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </nav>
  
          {/* Actions */}
          <div className="flex items-center gap-1 md:gap-4">
            {/* Theme Accent Picker */}


            <ThemeToggle />
            
            <div 
              className="relative hidden sm:block"
              onMouseEnter={handleLangEnter}
              onMouseLeave={handleLangLeave}
            >
              <button 
                className={cn(
                  "p-2 text-text-main hover:text-primary transition-colors flex items-center gap-1 group",
                  isLangOpen && "text-primary"
                )}
              >
                <Globe size={18} strokeWidth={1.5} className={cn("transition-transform duration-500", isLangOpen && "rotate-12")} />
                <span className="text-[10px] font-bold uppercase tracking-widest">{i18n.language.slice(0, 2)}</span>
              </button>
              
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                    transition={{ duration: 0.1, ease: "easeOut" }}
                    className="absolute right-0 top-full pt-2 z-50"
                  >
                    <div className="bg-bg-nav border border-border-subtle rounded-sm shadow-2xl overflow-hidden py-1 min-w-[140px] backdrop-blur-md">
                      {['de', 'en', 'fr', 'ar'].map((lng) => (
                        <button
                          key={lng}
                          onClick={() => {
                            changeLanguage(lng);
                            setIsLangOpen(false);
                          }}
                          className={cn(
                            "w-full text-left px-4 py-2.5 text-[10px] hover:bg-primary hover:text-primary-foreground text-text-main transition-all uppercase font-bold tracking-widest flex items-center justify-between group/item",
                            i18n.language.startsWith(lng) && "text-primary bg-primary/5"
                          )}
                        >
                          {lng}
                          {i18n.language.startsWith(lng) && <div className="w-1 h-1 rounded-full bg-primary" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
  
            <Link to="/wishlist" className="p-2 text-text-main hover:text-primary transition-colors relative hidden md:block group">
              <Heart size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-12" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>
  
            <Link to="/cart" className="p-2 text-text-main hover:text-primary transition-colors relative group">
              <ShoppingCart size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-12" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
  
            <Link to={isAuthenticated ? "/profile" : "/auth"} className="p-2 text-text-main hover:text-primary transition-colors group">
              <User size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-12" />
            </Link>
  
            {isAuthenticated && (
              <button 
                onClick={() => dispatch(logout())}
                className="p-2 text-text-muted hover:text-rose-500 transition-colors group hidden sm:block"
                title={t('profile.logout')}
              >
                <LogOut size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-x-1" />
              </button>
            )}
  
            <button className="lg:hidden p-2 text-text-main" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>
  
      {/* Mobile Menu - Outside the header to avoid stacking context issues with backdrop-blur */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-bg-nav flex flex-col text-text-main h-[100dvh]"
          >
            {/* Header inside mobile menu to ensure close button stays at top */}
            <div className="flex justify-between items-center p-8 shrink-0">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                <Logo />
              </Link>
              <button 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="p-3 bg-bg-card rounded-full text-text-main shadow-sm"
              >
                <X size={24} />
              </button>
            </div>
  
            {/* Scrollable Content Area */}
            <div className="flex-grow overflow-y-auto px-8 pb-12">
              <nav className="flex flex-col gap-4 mb-12">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.6 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-xl font-bold uppercase tracking-widest hover:text-primary transition-colors block text-text-main"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
  
              <div className="mt-auto space-y-10">
                {/* Secondary Links or CTA */}
                <div className="grid grid-cols-2 gap-4">
                  <Link 
                    to="/wishlist" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-4 border border-border-subtle bg-bg-card text-[10px] font-bold uppercase tracking-widest relative text-text-main"
                  >
                    <Heart size={16} />
                    {t('nav.wishlist')}
                    {wishlistCount > 0 && (
                      <span className="ml-1 bg-primary text-primary-foreground text-[8px] w-4 h-4 flex items-center justify-center rounded-full">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                  <Link 
                    to="/cart" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-4 border border-border-subtle bg-bg-card text-[10px] font-bold uppercase tracking-widest relative text-text-main"
                  >
                    <ShoppingCart size={16} />
                    {t('common.cart')}
                    {cartCount > 0 && (
                      <span className="ml-1 bg-primary text-primary-foreground text-[8px] w-4 h-4 flex items-center justify-center rounded-full">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </div>
  
                {/* Account */}
                <div className="flex gap-4">
                  <Link 
                    to={isAuthenticated ? "/profile" : "/auth"} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex-grow flex items-center justify-center gap-2 bg-text-main text-bg-page py-5 font-bold uppercase tracking-widest text-xs shadow-xl",
                      isAuthenticated && "w-3/4"
                    )}
                  >
                    <User size={18} />
                    {isAuthenticated ? t('profile.title') : t('common.login')}
                  </Link>
                  
                  {isAuthenticated && (
                    <button 
                      onClick={() => {
                        dispatch(logout());
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-1/4 flex items-center justify-center bg-rose-500 text-white py-5 shadow-xl"
                    >
                      <LogOut size={18} />
                    </button>
                  )}
                </div>
  
                {/* Settings: Language & Theme */}
                <div className="pt-8 border-t border-border-subtle space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('header.lang')}</span>
                    <div className="flex gap-2">
                      {['de', 'en', 'fr', 'ar'].map((lng) => (
                        <button
                          key={lng}
                          onClick={() => changeLanguage(lng)}
                          className={cn(
                            "w-8 h-8 flex items-center justify-center text-[10px] font-bold uppercase border rounded-full transition-all",
                            i18n.language.startsWith(lng) 
                              ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/30" 
                              : "border-border-subtle text-text-muted bg-bg-card"
                          )}
                        >
                          {lng}
                        </button>
                      ))}
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{t('header.Themes')}</span>
                    <div className="flex items-center gap-4">
                      <div className="flex gap-4">
                        {[
                          { color: '#a09568', name: 'Original' },
                          { color: '#c5a059', name: 'Golden' },
                          { color: '#2d5a27', name: 'Olive' },
                          { color: '#8c7355', name: 'Earth' }
                        ].map((theme) => (
                          <motion.button 
                            key={theme.color}
                            onClick={() => setBrandTheme(theme.color)} 
                            whileTap={{ scale: 0.8, rotate: -15 }}
                            className="w-5 h-5 rounded-full shadow-sm"
                            style={{ backgroundColor: theme.color }}
                          />
                        ))}
                      </div>
                      <div className="w-[1px] h-4 bg-border-subtle mx-2" />
                      <ThemeToggle />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
