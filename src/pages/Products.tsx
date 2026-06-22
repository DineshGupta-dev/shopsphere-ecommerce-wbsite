import { useEffect, useState, useMemo } from 'react';
import ProductCard from '../components/ui/ProductCard';
import { getProducts } from '../services/productService';
import { Product } from '../types';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { Search, SlidersHorizontal, PackageX } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    getProducts().then(data => {
      setProducts(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const categories = ['All', 'Fruits & Vegetables', 'Dairy & Bakery', 'Snacks & Beverages', 'Household', 'Pantry Staples'];

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sort
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => {
        const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
        const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
        return timeB - timeA;
      });
    }

    return result;
  }, [products, search, selectedCategory, sortBy]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full flex-1">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-display">All Groceries</h1>
          <p className="mt-3 text-lg md:text-xl text-gray-500">Browse our wide selection of fresh foods and everyday essentials.</p>
        </motion.div>
        
        {/* Search & Sort Controls */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 w-full md:w-auto"
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-2xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all sm:text-sm shadow-sm"
            />
          </div>
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-2xl px-4 shadow-sm focus-within:ring-2 focus-within:ring-gray-900 focus-within:bg-white transition-all">
             <SlidersHorizontal className="w-5 h-5 text-gray-400" />
             <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="block w-full py-3 text-sm border-none bg-transparent focus:outline-none focus:ring-0 text-gray-700 font-medium cursor-pointer"
             >
                <option value="newest">Sort by: Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
             </select>
          </div>
        </motion.div>
      </div>
      
      {/* Filters & Grid */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-56 flex-shrink-0">
          <div className="lg:sticky lg:top-32 space-y-8">
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 font-display">Categories</h3>
              <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide gap-2 lg:gap-1">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`whitespace-nowrap px-5 py-2.5 lg:py-3 rounded-full lg:rounded-2xl text-left flex items-center w-auto lg:w-full transition-all text-sm font-medium ${
                        isActive
                          ? 'bg-gray-900 text-white shadow-md'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <span>{category}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:gap-8">
               {Array.from({ length: 9 }).map((_, i) => (
                 <ProductCardSkeleton key={i} />
               ))}
             </div>
          ) : filteredAndSortedProducts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-32 text-center bg-gray-50 rounded-3xl border border-gray-100 border-dashed"
            >
              <div className="bg-white rounded-full p-6 mb-6 shadow-sm border border-gray-100">
                <PackageX className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-display">No products found</h3>
              <p className="text-gray-500 max-w-sm text-lg mb-8">
                We couldn't find anything matching "{search}" in {selectedCategory}. Try adjusting your filters.
              </p>
              {(search || selectedCategory !== 'All') && (
                <button
                  onClick={() => { setSearch(''); setSelectedCategory('All'); }}
                  className="px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50 transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:gap-8"
            >
              {filteredAndSortedProducts.map(product => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
