import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, User as UserIcon, ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../lib/animations';

const POSTS = [
  {
    id: '1',
    title: 'Die perfekte Vinaigrette: Ein Leitfaden',
    category: 'Technik',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    date: '12. Mai 2026',
    author: 'Elena K.'
  },
  {
    id: '2',
    title: 'Gebackener Feta mit Kräuteröl',
    category: 'Rezept',
    image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&q=80&w=800',
    date: '08. Mai 2026',
    author: 'Chef Marco'
  },
  {
    id: '3',
    title: 'Warum Erntezeitpunkt alles entscheidet',
    category: 'Wissen',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    date: '01. Mai 2026',
    author: 'Dr. Olive'
  }
];

export const Blog = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen pb-24 bg-bg-page px-6 lg:px-12 text-text-main">
      <div className="max-w-7xl mx-auto pt-24">
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center mb-24 text-center"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4">{t('blog.badge', 'Inspiration & Story')}</span>
          <h1 className="text-6xl md:text-7xl font-bold tracking-tighter uppercase mb-8">{t('nav.blog')}</h1>
          <p className="text-lg text-text-muted max-w-2xl leading-relaxed">
            {t('blog.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {POSTS.map(post => (
            <motion.article 
              key={post.id}
              variants={fadeInUp}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-bg-card text-text-main border border-border-subtle px-3 py-1 text-[10px] font-bold uppercase tracking-widest">{post.category}</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-text-muted">
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.date}</span>
                  <span className="flex items-center gap-1"><UserIcon size={12} /> {post.author}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tighter group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest border-b border-primary/20 pb-1 group-hover:border-primary transition-all">
                  {t('common.read_more')} <ArrowRight size={14} />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Categories / Filter */}
        <div className="mt-32 pt-16 border-t border-border-subtle flex flex-wrap justify-center gap-4">
          {['Alle Rezepte', 'Technik', 'Wissen', 'Oliven-Check', 'Interviews'].map(c => (
            <button key={c} className="px-6 py-2 border border-border-subtle text-[10px] uppercase font-bold tracking-widest hover:bg-primary hover:text-white transition-all">
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
