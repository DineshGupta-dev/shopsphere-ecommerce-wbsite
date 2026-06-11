import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, PackageX, Search, Download } from 'lucide-react';
import { getAllOrders, updateOrderStatus } from '../services/orderService';
import { Order, OrderStatus } from '../types';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function ManageOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await getAllOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      toast.success(`Order status updated to ${newStatus}`, { icon: '📦' });
    } catch (err) {
      console.error("Failed to update status", err);
      toast.error("Failed to update order status");
    }
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'Delivered': return 'bg-green-50 text-green-700 border-green-200/60 hover:bg-green-100';
      case 'Shipped': return 'bg-blue-50 text-blue-700 border-blue-200/60 hover:bg-blue-100';
      case 'Processing': return 'bg-yellow-50 text-yellow-700 border-yellow-200/60 hover:bg-yellow-100';
      default: return 'bg-gray-50 text-gray-700 border-gray-200/60 hover:bg-gray-100';
    }
  };

  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    order.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full bg-white relative">
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-50/50 via-white to-white"></div>

      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <Link to="/admin" className="inline-flex items-center text-sm font-semibold text-gray-400 hover:text-gray-900 mb-8 transition-colors uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Dashboard
        </Link>
      </motion.div>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-extrabold text-gray-900 font-display">Fulfillments</h1>
          <p className="mt-2 text-gray-500 text-lg">Process and track customer orders.</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by ID, email, status..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full sm:w-72 pl-11 pr-4 py-3 bg-gray-50 border-none rounded-full text-sm font-medium focus:ring-2 focus:ring-gray-900 focus:bg-white transition-all shadow-sm"
            />
          </div>
          <button 
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 rounded-full shadow-sm text-sm font-bold text-gray-900 bg-white hover:bg-gray-50 transition-all hover:scale-105 active:scale-95"
            onClick={() => toast("Export functionality not implemented.", { icon: 'ℹ️' })}
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </button>
        </motion.div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50/50">
              <tr>
                <th scope="col" className="px-8 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Order ID</th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Customer</th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Date</th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Total</th>
                <th scope="col" className="px-8 py-5 text-left text-xs font-bold text-gray-400 uppercase tracking-widest font-display">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-50">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                     <td className="px-8 py-6 whitespace-nowrap"><div className="h-6 w-24 bg-gray-100 rounded-md"></div></td>
                     <td className="px-6 py-6 whitespace-nowrap">
                       <div className="h-4 w-32 bg-gray-100 rounded mb-2"></div>
                     </td>
                     <td className="px-6 py-6 whitespace-nowrap"><div className="h-4 w-24 bg-gray-100 rounded"></div></td>
                     <td className="px-6 py-6 whitespace-nowrap"><div className="h-5 w-20 bg-gray-100 rounded"></div></td>
                     <td className="px-8 py-6 whitespace-nowrap"><div className="h-8 w-32 bg-gray-100 rounded-lg"></div></td>
                  </tr>
                ))
              ) : filteredOrders.length === 0 ? (
                <tr>
                   <td colSpan={5} className="px-6 py-24 text-center">
                     <div className="bg-gray-50 p-6 rounded-full inline-block mb-4">
                        <PackageX className="w-10 h-10 text-gray-300" />
                     </div>
                     <p className="text-xl font-bold text-gray-900 mb-2 font-display">No orders found</p>
                     <p className="text-gray-500 max-w-sm mx-auto">
                        {searchQuery ? `No orders match "${searchQuery}".` : "Wait for customers to place orders."}
                     </p>
                   </td>
                </tr>
              ) : (
                <AnimatePresence>
                  {filteredOrders.map((order) => (
                    <motion.tr 
                      key={order.id} 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-gray-50/50 transition-colors group"
                    >
                      <td className="px-8 py-5 whitespace-nowrap text-sm font-bold text-gray-900">
                        <span className="font-mono bg-gray-100/80 text-gray-700 px-3 py-1.5 rounded-lg border border-gray-200/50 uppercase tracking-wider">{order.id.slice(0, 8)}</span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">{order.userEmail.split('@')[0]}</div>
                        <div className="text-xs text-gray-500">{order.userEmail}</div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm font-medium text-gray-500">
                        {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Processing...'}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-base text-gray-900 font-extrabold font-display">
                        ${order.totalAmount.toFixed(2)}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap">
                        <div className={`inline-flex items-center rounded-xl border transition-colors ${getStatusColor(order.status)}`}>
                           <select 
                             className="block w-full pl-3 pr-8 py-2 text-xs uppercase tracking-widest font-bold bg-transparent border-none focus:ring-2 focus:ring-gray-900 rounded-xl cursor-pointer"
                             value={order.status}
                             onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                           >
                             <option value="Pending" className="text-gray-900">Pending</option>
                             <option value="Processing" className="text-gray-900">Processing</option>
                             <option value="Shipped" className="text-gray-900">Shipped</option>
                             <option value="Delivered" className="text-gray-900">Delivered</option>
                           </select>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
