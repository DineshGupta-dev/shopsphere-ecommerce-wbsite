import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../services/orderService';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const tax = cartTotal * 0.08; // 8% dummy tax
  const shipping = cartTotal > 0 && cartTotal < 50 ? 10 : 0; // Free shipping over $50
  const finalTotal = cartTotal + tax + shipping;

  const handleCheckout = async () => {
    console.log("Checkout initiated");
    if (!user) {
      console.warn("User is not authenticated. Redirecting to login.");
      toast.error("Please log in to complete your checkout.");
      navigate('/login');
      return;
    }
    
    console.log(`Setting up order for ${user.email} with total $${finalTotal}`);
    setIsCheckingOut(true);
    try {
      await createOrder({
        userId: user.uid,
        userEmail: user.email,
        items: cart,
        totalAmount: finalTotal,
        status: 'Pending'
      });
      console.log("Order created successfully");
      clearCart();
      toast.success("Order placed successfully!");
      navigate('/my-orders');
    } catch (error) {
      console.error("Checkout failed:", error);
      toast.error("Failed to complete checkout. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center min-h-[70vh] flex flex-col justify-center items-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="bg-gray-50/50 p-8 rounded-full border border-gray-100 mb-8"
        >
          <ShoppingBag className="w-20 h-20 text-gray-300" />
        </motion.div>
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4 font-display">Your cart is empty</h2>
        <p className="text-xl text-gray-500 mb-10 max-w-md mx-auto">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all hover:scale-105 active:scale-95">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white flex-1 relative">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-50 via-white to-white"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12 font-display tracking-tight">Shopping Cart</h1>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-16 lg:items-start">
          {/* Cart Items */}
          <div className="lg:col-span-7 xl:col-span-8">
            <ul className="divide-y divide-gray-100 border-t border-gray-100">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.li 
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                    className="flex py-8"
                  >
                    <div className="flex-shrink-0 w-28 h-32 sm:w-36 sm:h-40 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100/50 relative group">
                      <Link to={`/products/${item.product.id}`}>
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      </Link>
                    </div>

                    <div className="ml-6 flex-1 flex flex-col justify-between">
                      <div className="relative pr-9 sm:grid sm:grid-cols-3 sm:gap-x-6 sm:pr-0">
                        <div className="col-span-2">
                          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 hover:text-indigo-600 transition-colors font-display mb-1">
                            <Link to={`/products/${item.product.id}`}>
                              {item.product.name}
                            </Link>
                          </h3>
                          <p className="text-sm text-gray-500 mb-2 uppercase tracking-wide font-semibold text-[10px]">{item.product.category}</p>
                          <p className="text-lg font-bold text-gray-900 sm:hidden">${item.product.price.toFixed(2)}</p>
                        </div>

                        <div className="mt-4 sm:mt-0 sm:flex sm:justify-end">
                          <p className="text-xl font-bold text-gray-900 hidden sm:block">${item.product.price.toFixed(2)}</p>
                        </div>

                        <div className="absolute top-0 right-0 sm:top-1 sm:right-1">
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="bg-gray-50 p-2 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-auto pt-4">
                        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full h-10 w-28 shadow-sm">
                          <button
                            onClick={() => updateQuantity(item.product.id, -1)}
                            className="flex-1 flex justify-center items-center h-full text-gray-500 hover:text-gray-900 transition-colors group"
                            aria-label="Decrease quantity"
                          >
                            <div className="w-6 h-6 rounded-full group-hover:bg-gray-200 flex items-center justify-center transition-colors">
                              <Minus className="w-3 h-3" />
                            </div>
                          </button>
                          <span className="w-8 text-center text-sm font-semibold text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, 1)}
                            className="flex-1 flex justify-center items-center h-full text-gray-500 hover:text-gray-900 transition-colors group"
                            aria-label="Increase quantity"
                          >
                            <div className="w-6 h-6 rounded-full group-hover:bg-gray-200 flex items-center justify-center transition-colors">
                              <Plus className="w-3 h-3" />
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5 xl:col-span-4 mt-16 lg:mt-0">
            <div className="bg-gray-50/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-100/80 shadow-sm sticky top-28 w-full">
              <h2 className="text-xl font-bold text-gray-900 mb-8 font-display">Order Summary</h2>
              
              <dl className="space-y-4 text-sm text-gray-600">
                <div className="flex items-center justify-between pb-4">
                  <dt className="text-base text-gray-500">Subtotal</dt>
                  <dd className="text-base font-semibold text-gray-900">${cartTotal.toFixed(2)}</dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="flex items-center text-base text-gray-500">
                    Shipping
                    {shipping === 0 && <span className="ml-3 text-[10px] uppercase tracking-wider font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">Free</span>}
                  </dt>
                  <dd className="text-base font-semibold text-gray-900">
                    {shipping === 0 ? '$0.00' : `$${shipping.toFixed(2)}`}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-base text-gray-500">Estimated Tax</dt>
                  <dd className="text-base font-semibold text-gray-900">${tax.toFixed(2)}</dd>
                </div>
                <div className="flex items-center justify-between py-6 border-t font-display border-gray-200 mt-2">
                  <dt className="text-lg text-gray-900 font-bold">Total</dt>
                  <dd className="text-3xl font-extrabold text-gray-900">${finalTotal.toFixed(2)}</dd>
                </div>
              </dl>

              <div className="mt-8">
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full relative group bg-gray-900 border border-transparent rounded-2xl py-5 px-8 flex items-center justify-center text-lg font-bold text-white overflow-hidden shadow-xl shadow-gray-900/20 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 disabled:shadow-none"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                  <span className="relative flex items-center z-10">
                    {isCheckingOut ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : 'Checkout securely'}
                  </span>
                </button>
              </div>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>Secure payment processing guaranteed</span>
              </div>
            </div>
            
            <div className="mt-8 flex justify-between items-center text-sm font-medium">
              <Link to="/products" className="text-gray-500 hover:text-gray-900 inline-flex items-center transition-colors">
                <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                Continue Shopping
              </Link>
              <button 
                onClick={() => {
                  if (window.confirm('Are you sure you want to clear your cart?')) {
                    clearCart();
                  }
                }}
                disabled={isCheckingOut}
                className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-50"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
