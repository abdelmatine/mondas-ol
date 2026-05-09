/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './app/layout';
import { AuthGuard } from './lib/guards/AuthGuard';
import { AnimatePresence, motion } from 'motion/react';

import { Home } from './app/page';
import { Shop } from './app/shop/page';
import { Gallery } from './app/gallery/page';
import { ProductDetail } from './app/product/[id]/page';
import { Cart } from './app/cart/page';
import { Checkout } from './app/checkout/page';
import { Auth } from './app/auth/page';
import { Blog } from './app/blog/page';
import { FAQ } from './app/faq/page';
import { Contact } from './app/contact/page';
import { Profile } from './app/profile/page';
import { Wishlist } from './app/wishlist/page';
import { Story } from './app/story/page';

import { RoleGuard } from './lib/guards/RoleGuard';
import { UserRole } from './lib/types/user';
import { AdminDashboard } from './app/admin/dashboard/page';
import { UserManagement } from './app/admin/users/page';
import { ProductManagement } from './app/admin/products/page';
import { OrderManagement } from './app/admin/orders/page';
import { TestimonialManagement } from './app/admin/testimonials/page';

import './lib/i18n/config';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={location.pathname}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ 
          duration: 0.8, 
          ease: [0.22, 1, 0.36, 1] 
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/story" element={<Story />} />
          
          {/* Protected Routes */}
          <Route element={<AuthGuard />}>
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route element={<RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.MODERATOR]} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/products" element={<ProductManagement />} />
            <Route path="/admin/orders" element={<OrderManagement />} />
            <Route path="/admin/testimonials" element={<TestimonialManagement />} />
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </Router>
  );
}
