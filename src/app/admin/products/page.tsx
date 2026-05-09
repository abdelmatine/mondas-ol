import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { 
  Package, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  Filter,
  Eye,
  MoreVertical,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../../lib/animations';
import { useProducts } from '../../../lib/hooks/useProducts';
import { cn } from '../../../lib/utils';

export const ProductManagement = () => {
  const { t, i18n } = useTranslation();
  const { products, loading } = useProducts();
  const currentLang = i18n.language.slice(0, 2) as 'de' | 'en' | 'fr' | 'ar';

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
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-2 block">Inventory Control</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
              Product <span className="text-primary italic font-serif font-normal">Catalog</span>
            </h1>
          </motion.div>

          <motion.button 
            variants={fadeInUp}
            className="flex items-center gap-2 bg-text-main text-bg-page px-6 py-3 font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-all shadow-xl"
          >
            <Plus size={16} />
            Add New Product
          </motion.button>
        </motion.div>

        {/* Toolbar */}
        <motion.div 
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, SKU or category..." 
              className="w-full bg-bg-card border border-border-subtle pl-12 pr-4 py-4 text-sm outline-none focus:border-primary transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-4 bg-bg-card border border-border-subtle hover:border-primary transition-all text-xs font-bold uppercase tracking-widest">
            <Filter size={16} />
            Filter
          </button>
        </motion.div>

        {/* Product Table */}
        <motion.div 
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="bg-bg-card border border-border-subtle overflow-hidden"
        >
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left min-w-[1000px]">
              <thead>
                <tr className="bg-bg-page border-b border-border-subtle text-[10px] uppercase font-bold tracking-[0.2em] text-text-muted">
                  <th className="px-8 py-5">Product</th>
                  <th className="px-8 py-5">Category</th>
                  <th className="px-8 py-5">Price</th>
                  <th className="px-8 py-5">Stock</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <motion.tbody 
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="divide-y divide-border-subtle"
              >
                {products.map((product) => (
                  <motion.tr 
                    key={product.id} 
                    variants={fadeInUp}
                    className="hover:bg-primary/[0.02] transition-colors group"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-16 bg-bg-page overflow-hidden border border-border-subtle">
                          <img 
                            src={product.images[0]} 
                            alt="" 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                          />
                        </div>
                        <div>
                          <p className="font-bold text-sm tracking-tight mb-1">{product.name[currentLang] || product.name.en}</p>
                          <p className="text-[10px] text-text-muted font-mono uppercase">SKU: DG-{product.id.toUpperCase()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-text-muted">{product.category}</span>
                    </td>
                    <td className="px-8 py-6 font-bold text-sm">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <span className={cn(
                          "text-xs font-bold",
                          product.stock < 20 ? "text-rose-500" : "text-text-main"
                        )}>
                          {product.stock} units
                        </span>
                        <div className="w-24 h-1 bg-border-subtle">
                          <div 
                            className={cn("h-full", product.stock < 20 ? "bg-rose-500" : "bg-primary")} 
                            style={{ width: `${Math.min(product.stock, 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      {product.stock > 0 ? (
                        <span className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest text-emerald-500 px-2 py-1 bg-emerald-500/5 border border-emerald-500/20 rounded-full w-fit">
                          <CheckCircle2 size={12} />
                          Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest text-rose-500 px-2 py-1 bg-rose-500/5 border border-rose-500/20 rounded-full w-fit">
                          <XCircle size={12} />
                          Out of Stock
                        </span>
                      )}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary transition-all rounded-full" title="Quick View">
                          <Eye size={18} />
                        </button>
                        <button className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary transition-all rounded-full" title="Edit">
                          <Edit3 size={18} />
                        </button>
                        <button className="p-2 hover:bg-rose-500/10 text-text-muted hover:text-rose-500 transition-all rounded-full" title="Delete">
                          <Trash2 size={18} />
                        </button>
                        <button className="p-2 hover:bg-border-subtle text-text-muted transition-all rounded-full">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>
          <div className="p-8 border-t border-border-subtle flex items-center justify-between bg-bg-page/30">
            <p className="text-xs text-text-muted">Showing <span className="text-text-main font-bold">{products.length}</span> of <span className="text-text-main font-bold">{products.length}</span> products</p>
            <div className="flex gap-2">
              <button disabled className="px-4 py-2 border border-border-subtle text-xs font-bold uppercase tracking-widest opacity-50 cursor-not-allowed">Previous</button>
              <button disabled className="px-4 py-2 border border-border-subtle text-xs font-bold uppercase tracking-widest opacity-50 cursor-not-allowed">Next</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductManagement;
