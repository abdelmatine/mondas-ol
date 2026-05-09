import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Star, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Search,
  User,
  Quote,
  MoreHorizontal
} from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../../lib/animations';
import { useTestimonials } from '../../../lib/hooks/useTestimonials';
import { cn } from '../../../lib/utils';

export const TestimonialManagement = () => {
  const { t } = useTranslation();
  const { testimonials } = useTestimonials();

  return (
    <div className="min-h-screen bg-bg-page pt-32 pb-24 px-6 lg:px-12 font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <motion.div variants={fadeInUp}>
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-2 block">Social Proof</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
              Review <span className="text-primary italic font-serif font-normal">Moderation</span>
            </h1>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex gap-4">
            <div className="bg-bg-card border border-border-subtle px-6 py-3 flex items-center gap-4">
              <div className="text-center">
                <p className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Total</p>
                <p className="text-xl font-bold">{testimonials.length}</p>
              </div>
              <div className="w-[1px] h-8 bg-border-subtle" />
              <div className="text-center">
                <p className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Avg Rating</p>
                <p className="text-xl font-bold text-amber-500">4.9</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* List of Testimonials */}
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div 
              key={testimonial.id}
              variants={fadeInUp}
              className="bg-bg-card border border-border-subtle p-8 relative group hover:border-primary transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 text-primary/10" size={48} />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-full text-primary border border-primary/20">
                  <User size={24} />
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-widest text-sm">{testimonial.userName}</h3>
                  <p className="text-[10px] text-text-muted font-bold tracking-tighter uppercase">{testimonial.userRole}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={12} 
                      className={cn(
                        i < testimonial.rating ? "text-amber-500 fill-amber-500" : "text-text-muted"
                      )} 
                    />
                  ))}
                </div>
              </div>

              <p className="text-text-main text-sm leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-border-subtle">
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{testimonial.date}</span>
                <div className="flex gap-4">
                  <button className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-500 hover:underline">
                    <CheckCircle2 size={14} />
                    Approve
                  </button>
                  <button className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-rose-500 hover:underline">
                    <XCircle size={14} />
                    Reject
                  </button>
                  <button className="text-text-muted hover:text-primary transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 hover:bg-primary/5 rounded-full text-text-muted">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TestimonialManagement;
