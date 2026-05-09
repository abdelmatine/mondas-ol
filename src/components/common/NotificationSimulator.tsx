import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Bell, Tag, ShoppingBag } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const NotificationSimulator = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();

  useEffect(() => {
    const notifications = [
      { 
        title: t('notifications.recipe.title', 'New Recipe!'), 
        desc: t('notifications.recipe.desc', 'Discover our new lemon vinaigrette.'), 
        icon: <Tag className="text-primary" size={16} /> 
      },
      { 
        title: t('notifications.order.title', 'Order Update'), 
        desc: t('notifications.order.desc', 'Your last order has been shipped.'), 
        icon: <ShoppingBag className="text-primary" size={16} /> 
      },
      { 
        title: t('notifications.promo.title', 'Promotion'), 
        desc: t('notifications.promo.desc', '10% discount on all sets with code OLEA10.'), 
        icon: <Bell className="text-primary" size={16} /> 
      }
    ];

    const timer = setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * notifications.length);
      const note = notifications[randomIndex];
      
      toast(note.title, {
        description: note.desc,
        icon: note.icon,
        duration: 5000,
        className: theme === 'light' 
          ? '!bg-text-main !text-bg-page !border-border-subtle font-sans' 
          : '!bg-bg-card !text-text-main !border-border-subtle font-sans',
      });
    }, 25000); // Trigger after 25s for demo

    return () => clearTimeout(timer);
  }, [t, theme]);

  return null;
};
