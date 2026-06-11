import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { getProducts } from '../services/productService';
import { Product } from '../types';
import { motion } from 'framer-motion';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then(data => {
      setProducts(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const featuredProducts = products.slice(0, 4);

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
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white -z-10" />
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white to-transparent -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] font-display mb-6">
                Premium essentials <br className="hidden md:block"/> for modern living.
              </h1>
              <p className="text-xl md:text-2xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                Discover our latest collection of premium electronics, everyday carry, and home accessories designed for the modern lifestyle.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link to="/products" className="group h-14 inline-flex items-center justify-center px-8 text-lg font-semibold text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto">
                  Shop Collection
                  <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mt-20 md:mt-24 relative rounded-3xl overflow-hidden shadow-2xl bg-gray-100 aspect-video max-w-5xl mx-auto ring-1 ring-gray-900/5 group"
          >
            <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600" 
              alt="Store hero" 
              className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-8 lg:gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col items-center sm:items-start text-center sm:text-left"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                <ShoppingBag className="w-6 h-6 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-display">Premium Quality</h3>
              <p className="text-gray-500 leading-relaxed">Every product is tested for durability and excellence. We source only the best materials.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center sm:items-start text-center sm:text-left"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                <Truck className="w-6 h-6 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-display">Fast Shipping</h3>
              <p className="text-gray-500 leading-relaxed">Free priority shipping on all orders over $50. Track your package every step of the way.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center sm:items-start text-center sm:text-left"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                <ShieldCheck className="w-6 h-6 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-display">Secure Checkout</h3>
              <p className="text-gray-500 leading-relaxed">Your data is protected with military-grade 256-bit encryption. Shop with confidence.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-50 border-t border-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 lg:mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 font-display">Featured Products</h2>
              <p className="text-gray-500 text-lg md:text-xl">Carefully curated selections for your everyday.</p>
            </div>
            <Link to="/products" className="hidden sm:inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-gray-900 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors shadow-sm whitespace-nowrap">
              View All Products
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {[...Array(4)].map((_, i) => (
                  <div key={i} className="animate-pulse bg-white rounded-3xl p-4 border border-gray-100">
                     <div className="aspect-[4/5] bg-gray-100 rounded-2xl mb-4"></div>
                     <div className="h-4 bg-gray-100 rounded w-2/3 mb-2"></div>
                     <div className="h-4 bg-gray-100 rounded w-1/3"></div>
                  </div>
               ))}
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="py-20 text-center text-gray-500 bg-white rounded-3xl border border-gray-100 border-dashed">
              <p className="text-lg">No products found.</p>
            </div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
            >
              {featuredProducts.map(product => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
          
          <div className="mt-12 text-center sm:hidden">
            <Link to="/products" className="inline-flex items-center justify-center w-full px-6 py-4 text-base font-semibold text-gray-900 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
