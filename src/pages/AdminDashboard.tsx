import { Link } from 'react-router-dom';
import { Package, ShoppingBag, Users, DollarSign, ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const stats = [
    { id: 1, name: 'Total Revenue', value: '$34,561', icon: DollarSign, change: '+12%', changeType: 'positive' },
    { id: 2, name: 'Total Orders', value: '342', icon: ShoppingBag, change: '+5.4%', changeType: 'positive' },
    { id: 3, name: 'Products', value: '45', icon: Package, change: '-2%', changeType: 'negative' },
    { id: 4, name: 'Active Users', value: '1,240', icon: Users, change: '+18%', changeType: 'positive' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-1 w-full bg-[#F8FFF8] relative">
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#DCFCE7]/70 via-white to-white"></div>
      
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#111827] font-display mb-3">Admin Dashboard</h1>
        <p className="text-lg text-[#4B5563]">Overview of your store's performance and inventory.</p>
      </motion.div>

      <h2 className="text-sm font-bold text-[#16A34A] uppercase tracking-widest mb-6 font-display">Quick Actions</h2>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
      >
        <motion.div variants={itemVariants}>
          <Link to="/admin/products" className="block bg-white p-8 rounded-[28px] border border-[#DCFCE7] shadow-sm hover:shadow-[0_18px_45px_rgba(22,163,74,0.12)] transition-all duration-300 group">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="bg-[#16A34A] p-5 rounded-3xl text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-md">
                  <Package className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#111827] mb-1 font-display group-hover:text-[#16A34A] transition-colors">Manage Products</h3>
                  <p className="text-sm text-[#4B5563]">View, add, edit, or remove store inventory</p>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center shadow-sm border border-[#DCFCE7] group-hover:bg-[#16A34A] transition-colors">
                <ArrowRight className="w-5 h-5 text-[#166534] group-hover:text-white transition-colors transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Link to="/admin/orders" className="block bg-white p-8 rounded-[28px] border border-[#DCFCE7] shadow-sm hover:shadow-[0_18px_45px_rgba(22,163,74,0.12)] transition-all duration-300 group">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="bg-[#16A34A] p-5 rounded-3xl text-white group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 shadow-md">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#111827] mb-1 font-display group-hover:text-[#16A34A] transition-colors">Manage Orders</h3>
                  <p className="text-sm text-[#4B5563]">View and update customer order fulfillments</p>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center shadow-sm border border-[#DCFCE7] group-hover:bg-[#16A34A] transition-colors">
                <ArrowRight className="w-5 h-5 text-[#166534] group-hover:text-white transition-colors transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </motion.div>
      </motion.div>

      <h2 className="text-sm font-bold text-[#16A34A] uppercase tracking-widest mb-6 font-display">Overview</h2>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          const isPositive = stat.changeType === 'positive';
          return (
            <motion.div key={stat.id} variants={itemVariants} className="bg-white rounded-[28px] border border-[#DCFCE7] shadow-sm hover:shadow-[0_18px_45px_rgba(22,163,74,0.08)] transition-shadow relative overflow-hidden group">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-[#4B5563] uppercase tracking-wider">{stat.name}</h3>
                  <div className={`p-2 rounded-2xl ${isPositive ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-rose-100 text-rose-700'}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-4 mt-2">
                  <div className="text-4xl font-extrabold text-[#111827] font-display tracking-tight">{stat.value}</div>
                </div>
              </div>
              
              <div className="bg-[#ECFDF5] px-6 py-4 flex items-center gap-2 border-t border-[#DCFCE7]">
                <div className={`flex items-center text-sm font-bold ${isPositive ? 'text-[#166534]' : 'text-rose-700'}`}>
                  {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                  {stat.change}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">vs last month</div>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#16A34A]/20 rounded-[28px] transition-colors pointer-events-none"></div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
