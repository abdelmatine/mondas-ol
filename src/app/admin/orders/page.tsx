import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Download, 
  ExternalLink,
  ChevronRight,
  Calendar,
  Clock,
  Printer
} from 'lucide-react';
import { toast } from 'sonner';
import { fadeInUp, staggerContainer } from '../../../lib/animations';
import { useOrders } from '../../../lib/hooks/useOrders';
import { cn } from '../../../lib/utils';

export const OrderManagement = () => {
  const { t } = useTranslation();
  const { orders } = useOrders();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5';
      case 'shipped': return 'border-blue-500/30 text-blue-500 bg-blue-500/5';
      case 'pending': return 'border-amber-500/30 text-amber-500 bg-amber-500/5';
      case 'cancelled': return 'border-rose-500/30 text-rose-500 bg-rose-500/5';
      default: return 'border-border-subtle text-text-muted bg-transparent';
    }
  };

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
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-2 block">Sales History</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
              Order <span className="text-primary italic font-serif font-normal">Fulfillment</span>
            </h1>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex gap-4">
            <button 
              onClick={() => toast.success('Sales report exported to CSV')}
              className="flex items-center gap-2 border border-border-subtle px-6 py-3 font-bold uppercase tracking-widest text-[10px] hover:border-primary transition-all"
            >
              <Download size={14} />
              Export All
            </button>
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-text-main text-bg-page px-6 py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-primary hover:text-white transition-all"
            >
              <Printer size={14} />
              Print Invoices
            </button>
          </motion.div>
        </motion.div>

        {/* Filters */}
        <motion.div 
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="flex flex-wrap gap-4 mb-8"
        >
          <div className="relative flex-grow min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search by Order ID, Customer, or Phone..." 
              className="w-full bg-bg-card border border-border-subtle pl-12 pr-4 py-4 text-sm outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex bg-bg-card border border-border-subtle p-1">
            {['All', 'Pending', 'Shipped', 'Delivered'].map(tab => (
              <button 
                key={tab}
                className={cn(
                  "px-6 py-3 text-[10px] uppercase font-bold tracking-widest transition-all",
                  tab === 'All' ? 'bg-text-main text-bg-page' : 'hover:bg-primary/5'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Orders Table */}
        <motion.div 
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="bg-bg-card border border-border-subtle overflow-hidden"
        >
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left min-w-[900px]">
              <thead>
                <tr className="bg-bg-page border-b border-border-subtle text-[10px] uppercase font-bold tracking-[0.2em] text-text-muted">
                  <th className="px-8 py-5">Order ID</th>
                  <th className="px-8 py-5">Placement Date</th>
                  <th className="px-8 py-5">Customer</th>
                  <th className="px-8 py-5">Items</th>
                  <th className="px-8 py-5">Total</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Action</th>
                </tr>
              </thead>
              <motion.tbody 
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="divide-y divide-border-subtle"
              >
                {orders.map((order) => (
                  <motion.tr 
                    key={order.id} 
                    variants={fadeInUp}
                    className="hover:bg-primary/[0.02] transition-colors group"
                  >
                    <td className="px-8 py-6">
                      <span className="font-mono font-bold text-primary tracking-tight text-sm uppercase">{order.id}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-xs font-bold">
                          <Calendar size={12} className="text-text-muted" />
                          {order.date}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-text-muted font-bold">
                          <Clock size={12} />
                          10:45 AM
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold uppercase tracking-widest">Customer ID: {Math.floor(Math.random() * 1000)}</span>
                        <span className="text-[10px] text-text-muted">customer@example.com</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-bold">{order.items.reduce((acc, item) => acc + item.quantity, 0)} items</span>
                    </td>
                    <td className="px-8 py-6 font-bold text-sm">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "text-[9px] uppercase font-bold tracking-widest px-3 py-1 border rounded-full inline-block",
                        getStatusColor(order.status)
                      )}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex justify-end gap-2">
                        <button className="flex items-center gap-2 border border-border-subtle px-4 py-2 hover:border-primary transition-all group/btn">
                          <span className="text-[10px] uppercase font-bold tracking-widest">Details</span>
                          <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>
          <div className="p-8 border-t border-border-subtle flex items-center justify-between bg-bg-page/30">
            <p className="text-xs text-text-muted font-bold tracking-widest uppercase">Page 1 of 1</p>
            <div className="flex gap-4">
              <span className="text-xs text-text-muted italic">End of results for the selected period.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderManagement;
