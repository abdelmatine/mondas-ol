import React from 'react';
import { motion } from 'motion/react';
import { User, Shield, ShieldAlert, Trash2, Mail, Calendar } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../../lib/animations';

const MOCK_USERS = [
  { id: 'u1', name: 'Admin User', email: 'admin@dougga.com', role: 'admin', joined: 'Jan 2024' },
  { id: 'u2', name: 'John Doe', email: 'john@example.com', role: 'customer', joined: 'Mar 2024' },
  { id: 'u3', name: 'Sarah Mod', email: 'mod@dougga.com', role: 'moderator', joined: 'Feb 2024' },
];

export const UserManagement = () => {
  return (
    <div className="min-h-screen bg-bg-page pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="mb-12"
        >
          <motion.h1 variants={fadeInUp} className="text-4xl font-bold tracking-tighter mb-4">
            User <span className="text-primary italic font-serif font-normal">Management</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-text-muted">Control user access and administrative roles.</motion.p>
        </motion.div>

        <motion.div 
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="bg-bg-card border border-border-subtle"
        >
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left min-w-[800px]">
              <thead>
                <tr className="border-b border-border-subtle text-[10px] uppercase font-bold tracking-widest text-text-muted">
                  <th className="px-8 py-6">User</th>
                  <th className="px-8 py-6">Role</th>
                  <th className="px-8 py-6">Joined</th>
                  <th className="px-8 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <motion.tbody 
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="divide-y divide-border-subtle"
              >
                {MOCK_USERS.map((u) => (
                  <motion.tr 
                    key={u.id} 
                    variants={fadeInUp}
                    className="hover:bg-primary/[0.02]"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-full text-primary">
                          <User size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-sm tracking-widest uppercase">{u.name}</p>
                          <p className="text-xs text-text-muted">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`text-[10px] uppercase font-bold tracking-widest px-3 py-1 border rounded-full ${
                        u.role === 'admin' ? 'border-primary text-primary bg-primary/5' :
                        u.role === 'moderator' ? 'border-blue-500/30 text-blue-500 bg-blue-500/5' :
                        'border-text-muted/30 text-text-muted'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-xs text-text-muted">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        {u.joined}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 hover:text-primary transition-colors"><Shield size={16} /></button>
                        <button className="p-2 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserManagement;
