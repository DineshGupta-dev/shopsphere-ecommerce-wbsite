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
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-1 w-full bg-white relative">
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50/50 via-white to-white"></div>
      
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-display mb-3">Admin Dashboard</h1>
        <p className="text-lg text-gray-500">Overview of your store's performance and inventory.</p>
      </motion.div>

      {/* Quick Actions */}
      <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 font-display">Quick Actions</h2>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
      >
        <motion.div variants={itemVariants}>
          <Link to="/admin/products" className="block bg-gray-50/50 p-8 rounded-3xl border border-gray-100/80 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 group">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="bg-gray-900 p-5 rounded-2xl text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-md">
                  <Package className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 font-display group-hover:text-indigo-600 transition-colors">Manage Products</h3>
                  <p className="text-sm text-gray-500">View, add, edit, or remove store inventory</p>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100 group-hover:bg-gray-900 group-hover:border-gray-900 transition-colors">
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Link to="/admin/orders" className="block bg-gray-50/50 p-8 rounded-3xl border border-gray-100/80 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 group">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="bg-gray-900 p-5 rounded-2xl text-white group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 shadow-md">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 font-display group-hover:text-indigo-600 transition-colors">Manage Orders</h3>
                  <p className="text-sm text-gray-500">View and update customer order fulfillments</p>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100 group-hover:bg-gray-900 group-hover:border-gray-900 transition-colors">
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </motion.div>
      </motion.div>

      {/* Stats overview */}
      <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 font-display">Overview</h2>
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
            <motion.div key={stat.id} variants={itemVariants} className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">{stat.name}</h3>
                  <div className={`p-2 rounded-xl ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-4 mt-2">
                  <div className="text-4xl font-extrabold text-gray-900 font-display tracking-tight">{stat.value}</div>
                </div>
              </div>
              
              <div className="bg-gray-50 px-6 py-4 flex items-center gap-2 border-t border-gray-100/50">
                <div className={`flex items-center text-sm font-bold ${isPositive ? 'text-green-700' : 'text-red-700'}`}>
                  {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                  {stat.change}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">vs last month</div>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gray-900/5 rounded-3xl transition-colors pointer-events-none"></div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
