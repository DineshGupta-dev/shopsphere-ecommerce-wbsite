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
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="flex flex-col flex-1">
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#DCFCE7] to-white -z-10" />
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#16A34A]/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="max-w-xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-4 py-2 text-sm font-semibold text-[#065f46] mb-6">
                FreshMart Supermarket
              </span>
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-[#111827] leading-[1.02] font-display mb-6">
                Fresh Groceries,
                <span className="text-[#16A34A] block">Delivered To Your Doorstep</span>
              </h1>
              <p className="text-lg md:text-xl text-[#4B5563] max-w-2xl leading-relaxed mb-10">
                Shop fresh fruits, vegetables, dairy products, snacks, beverages, and daily essentials at affordable prices.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link to="/products" className="inline-flex items-center justify-center rounded-full bg-[#16A34A] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-[#16a34a]/20 hover:bg-[#15803d] transition-transform hover:-translate-y-0.5">
                  Shop Groceries
                </Link>
                <Link to="/products" className="inline-flex items-center justify-center rounded-full border border-[#DCFCE7] bg-white px-8 py-4 text-lg font-semibold text-[#111827] hover:bg-[#DCFCE7] transition-all">
                  Browse Categories
                </Link>
              </div>

              <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: '🚚', title: 'Fast Local Delivery', description: 'Reach your home in hours with our local grocery service.' },
                  { icon: '🥬', title: 'Farm Fresh Products', description: 'Fresh-picked produce and everyday ingredients.' },
                  { icon: '💰', title: 'Best Prices Guaranteed', description: 'Great value for families and daily shoppers.' },
                  { icon: '🛒', title: 'One Stop Grocery Store', description: 'Everything you need in one easy shopping experience.' },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="rounded-3xl border border-[#DCFCE7] bg-white p-6 shadow-sm hover:shadow-lg transition-all"
                  >
                    <div className="text-3xl mb-4">{item.icon}</div>
                    <h3 className="text-xl font-bold text-[#111827] mb-2 font-display">{item.title}</h3>
                    <p className="text-[#4B5563] leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="relative"
            >
              <div className="rounded-[40px] overflow-hidden shadow-[0_30px_80px_rgba(22,163,74,0.12)]">
                <img
                  src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200"
                  alt="Fresh grocery produce in supermarket"
                  className="w-full h-full object-cover min-h-[420px]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#F8FFF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#16A34A] mb-4">Shop by category</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827] font-display">Browse our grocery categories</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">Find everything you need for your kitchen, pantry, and home in one place.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { emoji: '🍎', title: 'Fruits & Vegetables', description: 'Fresh, farm-picked produce every day.' },
              { emoji: '🥛', title: 'Dairy & Bakery', description: 'Milk, cheese, bread, and bakery essentials.' },
              { emoji: '🥤', title: 'Beverages', description: 'Fresh juices, soft drinks, and daily drinks.' },
              { emoji: '🍪', title: 'Snacks & Biscuits', description: 'Tasty bites for every moment.' },
              { emoji: '🧴', title: 'Household Essentials', description: 'Cleaning, home care, and more.' },
              { emoji: '🌾', title: 'Grocery Staples', description: 'Rice, pulses, spices, and pantry must-haves.' },
            ].map((category) => (
              <div key={category.title} className="rounded-3xl border border-[#DCFCE7] bg-white p-6 shadow-sm hover:shadow-lg transition-all">
                <div className="text-4xl mb-4">{category.emoji}</div>
                <h3 className="text-xl font-bold text-[#111827] mb-2 font-display">{category.title}</h3>
                <p className="text-gray-600">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-t border-[#DCFCE7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 lg:mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827] mb-4 font-display">Fresh Picks for Today</h2>
              <p className="text-[#4B5563] text-lg md:text-xl">Browse our latest selections perfect for your home and daily meals.</p>
            </div>
            <Link to="/products" className="hidden sm:inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#111827] bg-[#DCFCE7] border border-[#DCFCE7] rounded-full hover:bg-[#16A34A] hover:text-white transition-colors shadow-sm whitespace-nowrap">
              Browse All Groceries
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse bg-[#F8FFF8] rounded-3xl p-4 border border-[#DCFCE7] shadow-sm">
                  <div className="aspect-[4/5] bg-[#DCFCE7] rounded-3xl mb-4" />
                  <div className="h-4 bg-[#DCFCE7] rounded mb-3"></div>
                  <div className="h-4 bg-[#DCFCE7] rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="py-20 text-center text-[#4B5563] bg-[#F0FDF4] rounded-3xl border border-[#DCFCE7]">
              <p className="text-lg">No products found.</p>
            </div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-100px' }}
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
            <Link to="/products" className="inline-flex items-center justify-center w-full px-6 py-4 text-base font-semibold text-[#111827] bg-[#DCFCE7] border border-[#DCFCE7] rounded-2xl hover:bg-[#16A34A] hover:text-white transition-all shadow-sm">
              Browse All Groceries
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
