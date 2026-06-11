import { useEffect, useState } from 'react';
import { Package, CheckCircle, Truck, Clock, Loader2, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUserOrders } from '../services/orderService';
import { Order, OrderStatus } from '../types';
import { motion } from 'framer-motion';

export default function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getUserOrders(user.uid)
        .then(setOrders)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user]);

  const getStatusStep = (status: OrderStatus) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Processing': return 2;
      case 'Shipped': return 3;
      case 'Delivered': return 4;
      default: return 1;
    }
  };

  const statusProgress = (status: OrderStatus) => {
    const step = getStatusStep(status);
    return (
      <div className="w-full mt-4 flex items-center justify-between relative px-2">
        <div className="absolute left-2 right-2 top-1/2 h-0.5 -mt-px bg-gray-200/50 z-0 rounded-full"></div>
        <div 
          className="absolute left-2 top-1/2 h-0.5 -mt-px bg-gray-900 z-0 transition-all duration-700 ease-in-out rounded-full"
          style={{ width: `calc(${(step - 1) * 33.33}% - 8px)` }}
        ></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${step >= 1 ? 'bg-gray-900 text-white shadow-md scale-110' : 'bg-gray-100 text-gray-400'}`}>
            <Clock className="w-4 h-4" />
          </div>
          <span className={`text-[10px] uppercase tracking-widest mt-3 font-bold ${step >= 1 ? 'text-gray-900' : 'text-gray-400'}`}>Pending</span>
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${step >= 2 ? 'bg-gray-900 text-white shadow-md scale-110' : 'bg-gray-100 text-gray-400'}`}>
            {step === 2 ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 ml-0.5" />}
          </div>
          <span className={`text-[10px] uppercase tracking-widest mt-3 font-bold ${step >= 2 ? 'text-gray-900' : 'text-gray-400'}`}>Process</span>
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${step >= 3 ? 'bg-gray-900 text-white shadow-md scale-110' : 'bg-gray-100 text-gray-400'}`}>
            <Truck className="w-4 h-4" />
          </div>
          <span className={`text-[10px] uppercase tracking-widest mt-3 font-bold ${step >= 3 ? 'text-gray-900' : 'text-gray-400'}`}>Shipped</span>
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${step >= 4 ? 'bg-gray-900 text-white shadow-md scale-110' : 'bg-gray-100 text-gray-400'}`}>
            <CheckCircle className="w-4 h-4" />
          </div>
          <span className={`text-[10px] uppercase tracking-widest mt-3 font-bold ${step >= 4 ? 'text-gray-900' : 'text-gray-400'}`}>Delivered</span>
        </div>
      </div>
    );
  }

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-1 w-full flex flex-col">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2 font-display">My Orders</h1>
        <p className="text-gray-500 mb-12 text-lg">Track and manage your recent purchases.</p>
      </motion.div>
      
      {loading ? (
        <div className="space-y-8">
          {Array.from({ length: 3 }).map((_, i) => (
             <div key={i} className="bg-white rounded-3xl border border-gray-100/80 p-8 animate-pulse shadow-sm">
                <div className="flex justify-between border-b border-gray-100 pb-6 mb-6">
                  <div className="space-y-3">
                    <div className="h-5 w-40 bg-gray-100 rounded-md"></div>
                    <div className="h-4 w-28 bg-gray-100 rounded-md"></div>
                  </div>
                  <div className="h-10 w-28 bg-gray-100 rounded-xl"></div>
                </div>
                <div className="h-24 bg-gray-50 rounded-2xl mb-6"></div>
                <div className="h-20 bg-gray-50 rounded-2xl"></div>
             </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-24 bg-gray-50/50 rounded-3xl border border-gray-100 border-dashed"
        >
          <div className="bg-white p-6 rounded-full inline-flex mb-6 shadow-sm border border-gray-100">
            <Package className="w-12 h-12 text-gray-300 mx-auto" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3 font-display">No orders yet</h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto text-lg">Looks like you haven't made any purchases yet. Your future orders will appear here.</p>
          <Link to="/products" className="inline-flex items-center px-8 py-4 text-base font-semibold rounded-full text-white bg-gray-900 hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-md">
            Start Shopping
          </Link>
        </motion.div>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {orders.map((order) => (
            <motion.div key={order.id} variants={itemVariants} className="bg-white rounded-3xl border border-gray-100/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col relative">
              
              <div className="flex flex-col md:flex-row md:items-start justify-between border-b border-gray-100 pb-6 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-2xl font-bold text-gray-900 font-display">${order.totalAmount.toFixed(2)}</p>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      order.status === 'Delivered' ? 'bg-green-50 text-green-700 border border-green-200/50' : 
                      order.status === 'Shipped' ? 'bg-blue-50 text-blue-700 border border-blue-200/50' :
                      order.status === 'Processing' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200/50' :
                      'bg-gray-50 text-gray-700 border border-gray-200/50'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-500">
                    Placed <span className="text-gray-900">{order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'recently'}</span>
                  </p>
                </div>
                <div className="mt-4 md:mt-0 text-left md:text-right">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Order #</p>
                  <p className="font-mono text-sm text-gray-900">{order.id}</p>
                </div>
              </div>

              <div className="mb-8">
                <ul className="divide-y divide-gray-50">
                  {order.items.map((item, index) => (
                    <li key={`${item.product.id}-${index}`} className="py-4 flex items-center group">
                      <div className="relative flex-shrink-0">
                        <Link to={`/products/${item.product.id}`} className="block w-20 h-20 rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
                          <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </Link>
                        <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-sm">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="ml-6 flex-1">
                        <p className="text-base font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                           <Link to={`/products/${item.product.id}`}>{item.product.name}</Link>
                        </p>
                        <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{item.product.category}</p>
                      </div>
                      <p className="text-base font-bold text-gray-900 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100/50">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50/50 rounded-2xl p-8 border border-gray-100/50 mt-auto">
                {statusProgress(order.status)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
