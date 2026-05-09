import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Users, 
  ShoppingBag, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Settings, 
  BarChart3,
  Bell,
  Search,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../../lib/animations';
import { cn } from '../../../lib/utils';
import { ElegantSeparator } from '../../../components/common/ElegantSeparator';
import { useProducts } from '../../../lib/hooks/useProducts';
import { useOrders } from '../../../lib/hooks/useOrders';
import { useTestimonials } from '../../../lib/hooks/useTestimonials';

export const AdminDashboard = () => {
  const { t } = useTranslation();
  const { products } = useProducts();
  const { orders } = useOrders();
  const { testimonials } = useTestimonials();

  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
  const totalSales = orders.length;
  const totalProducts = products.length;
  const avgRating = testimonials.reduce((acc, t) => acc + t.rating, 0) / (testimonials.length || 1);

  // Group revenue by day for the last 7 days
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dailyRevenue = Array(7).fill(0).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split('T')[0];
    const dayTotal = orders
      .filter(o => o.date === dateStr)
      .reduce((acc, o) => acc + o.total, 0);
    return { day: days[date.getDay()], total: dayTotal };
  });

  const maxDailyRevenue = Math.max(...dailyRevenue.map(d => d.total), 1);

  const STATS = [
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, trend: '+12.5%', color: 'text-primary' },
    { label: 'Total Orders', value: totalSales, icon: ShoppingBag, trend: '+5.4%', color: 'text-emerald-500' },
    { label: 'Total Products', value: totalProducts, icon: Package, trend: '+2.1%', color: 'text-blue-500' },
    { label: 'Avg Rating', value: avgRating.toFixed(1), icon: TrendingUp, trend: '+0.8%', color: 'text-amber-500' },
  ];

  const RECENT_ORDERS = orders.slice(0, 5);

  return (
    <div className="min-h-screen bg-bg-page pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
        >
          <motion.div variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">
              Admin <span className="text-primary italic font-serif font-normal">Dashboard</span>
            </h1>
            <p className="text-text-muted">Welcome back, Administrator. Here's what's happening today.</p>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input 
                type="text" 
                placeholder="Search analytics..." 
                className="bg-bg-card border border-border-subtle rounded-none px-10 py-2 text-sm focus:ring-1 focus:ring-primary outline-none w-full md:w-64 transition-all"
              />
            </div>
            <button className="p-2 bg-bg-card border border-border-subtle hover:border-primary transition-colors relative flex-shrink-0">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full" />
            </button>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {STATS.map((stat, i) => (
            <motion.div 
              key={i}
              variants={fadeInUp}
              className="bg-bg-card border border-border-subtle p-6 hover:border-primary/30 transition-all group cursor-default"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <stat.icon size={20} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider",
                  stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'
                )}>
                  {stat.trend.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {stat.trend}
                </div>
              </div>
              <h3 className="text-text-muted text-[10px] uppercase tracking-[0.15em] font-bold mb-1 truncate">{stat.label}</h3>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight break-all">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chart Placeholder */}
          <motion.div 
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="lg:col-span-2 bg-bg-card border border-border-subtle p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <BarChart3 size={20} className="text-primary" />
                Revenue Analytics
              </h3>
              <select className="bg-transparent border border-border-subtle rounded-none text-[10px] font-bold text-primary uppercase tracking-widest px-3 py-1 cursor-pointer outline-none hover:border-primary transition-colors">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>All Time</option>
              </select>
            </div>
            
            <div className="h-[300px] w-full border-b border-l border-border-subtle relative flex items-end justify-between px-2 sm:px-4 pb-4">
              {dailyRevenue.map((d, i) => {
                const height = (d.total / maxDailyRevenue) * 100;
                return (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(height, 5)}%` }} // Minimum height for visibility
                    transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full mx-0.5 sm:mx-2 bg-gradient-to-t from-primary/5 via-primary/20 to-primary/40 relative group"
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-text-main text-bg-page text-[10px] font-bold px-2 py-1 opacity-0 group-hover:opacity-100 transition-all pointer-events-none transform translate-y-2 group-hover:translate-y-0 z-10 whitespace-nowrap">
                      ${d.total.toFixed(2)}
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <div className="flex justify-between mt-4 px-2 sm:px-4">
              {dailyRevenue.map((d, i) => (
                <span key={i} className="text-[9px] sm:text-[10px] text-text-muted font-bold uppercase tracking-widest">{d.day}</span>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions & Recent */}
          <div className="space-y-8">
            <motion.div 
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              className="bg-bg-card border border-border-subtle p-8"
            >
              <h3 className="text-xl font-bold tracking-tight mb-6 flex items-center gap-2">
                <Package size={20} className="text-primary" />
                Management
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Products', icon: Package, link: '/admin/products' },
                  { label: 'Orders', icon: ShoppingBag, link: '/admin/orders' },
                  { label: 'Users', icon: Users, link: '/admin/users' },
                  { label: 'Reviews', icon: MessageSquare, link: '/admin/testimonials' },
                  { label: 'Store', icon: ArrowUpRight, link: '/' },
                  { label: 'Settings', icon: Settings, link: '#' },
                ].map((action, i) => (
                  <Link 
                    key={i} 
                    to={action.link}
                    className="flex flex-col items-center justify-center p-4 border border-border-subtle hover:border-primary hover:bg-primary/5 transition-all gap-2 group text-center"
                  >
                    <action.icon size={20} className="text-text-muted group-hover:text-primary transition-colors" />
                    <span className="text-[10px] uppercase font-bold tracking-widest">{action.label}</span>
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div 
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              className="bg-bg-card border border-border-subtle p-8"
            >
              <h3 className="text-xl font-bold tracking-tight mb-6">Market Distribution</h3>
              <div className="space-y-5">
                {[
                  { country: 'Germany', percentage: 45 },
                  { country: 'Tunisia', percentage: 25 },
                  { country: 'France', percentage: 15 },
                  { country: 'USA', percentage: 15 },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold">
                      <span className="text-text-muted">{item.country}</span>
                      <span>{item.percentage}%</span>
                    </div>
                    <div className="w-full h-1 bg-primary/5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <ElegantSeparator />

        {/* Recent Orders Table */}
        <motion.div 
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="bg-bg-card border border-border-subtle overflow-hidden shadow-sm"
        >
          <div className="p-8 border-b border-border-subtle flex items-center justify-between">
            <h3 className="text-2xl font-bold tracking-tighter italic font-serif">Recent <span className="text-primary not-italic font-sans font-bold">Orders</span></h3>
            <Link to="/admin/orders" className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="bg-bg-page border-b border-border-subtle text-[10px] uppercase font-bold tracking-[0.2em] text-text-muted">
                  <th className="px-8 py-4">Order ID</th>
                  <th className="px-8 py-4">Date</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <motion.tbody 
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="divide-y divide-border-subtle"
              >
                {RECENT_ORDERS.map((order, i) => (
                  <motion.tr 
                    key={i} 
                    variants={fadeInUp}
                    className="hover:bg-primary/[0.02] transition-colors group"
                  >
                    <td className="px-8 py-6 text-xs font-mono font-bold text-primary">{order.id}</td>
                    <td className="px-8 py-6 text-xs text-text-muted">{order.date}</td>
                    <td className="px-8 py-6 text-xs font-bold">${order.total.toFixed(2)}</td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "text-[9px] uppercase font-bold tracking-widest px-3 py-1 border rounded-full",
                        order.status === 'delivered' ? 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5' :
                        order.status === 'pending' ? 'border-amber-500/30 text-amber-500 bg-amber-500/5' :
                        order.status === 'cancelled' ? 'border-rose-500/30 text-rose-500 bg-rose-500/5' :
                        'border-blue-500/30 text-blue-500 bg-blue-500/5'
                      )}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-[10px] uppercase font-bold tracking-widest text-primary hover:underline transition-all">Details</button>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>
          <div className="p-6 bg-bg-page/50 text-center">
            <button className="text-[10px] font-bold uppercase tracking-widest hover:text-primary transition-colors text-text-muted">
              Download Sales Report (CSV)
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
