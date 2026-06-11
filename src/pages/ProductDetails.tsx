import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, Shield, Truck, PackageCheck, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getProductById } from '../services/productService';
import { Product } from '../types';
import { motion } from 'framer-motion';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getProductById(id).then(data => {
        setProduct(data);
        setLoading(false);
      }).catch(err => {
        console.error(err);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-400 font-medium tracking-widest uppercase text-sm">Loading</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 font-display mb-4">Product not found</h2>
        <p className="text-lg text-gray-500 mb-10 max-w-lg mx-auto">The product you are looking for does not exist or has been removed from our catalog.</p>
        <Link to="/products" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all hover:scale-105">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <Link to="/products" className="inline-flex items-center text-sm font-semibold text-gray-400 hover:text-gray-900 mb-10 transition-colors group tracking-wide uppercase">
        <ArrowLeft className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
        Back to Products
      </Link>

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-16 xl:gap-x-24">
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:max-w-2xl lg:self-start w-full relative group"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-100/50 aspect-square bg-gray-50 relative">
            <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute top-6 left-6 z-20">
              <span className="text-xs font-bold tracking-widest uppercase text-gray-900 bg-white/90 backdrop-blur-xl px-4 py-2 rounded-full shadow-sm">
                {product.category}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-12 px-4 sm:px-0 lg:mt-0 relative flex flex-col h-full"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4 font-display leading-[1.1]">
            {product.name}
          </h1>
          
          <div className="flex items-center mt-2 flex-wrap gap-4">
            <p className="text-4xl text-gray-900 font-bold">${product.price.toFixed(2)}</p>
            <div className="pl-6 border-l w-px h-8 bg-gray-200 hidden sm:block"></div>
            <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < 4 ? 'text-gray-900 fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="ml-3 text-sm font-medium text-gray-600">4.8 (117 reviews)</span>
            </div>
          </div>
          
          <div className="mt-8">
            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold tracking-wide ${product.stock > 0 ? 'bg-green-50 text-green-700 border border-green-200/50' : 'bg-red-50 text-red-700 border border-red-200/50'}`}>
              <span className={`w-2 h-2 rounded-full mr-2 ${product.stock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
              {product.stock > 0 ? `${product.stock} items available` : 'Out of stock'}
            </span>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 font-display">Description</h3>
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              {product.description}
            </p>
          </div>

          {/* Policy Features */}
          <div className="mt-12 bg-gray-50 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border border-gray-100">
            <div className="flex items-start text-sm">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-gray-200 mr-4 shadow-sm flex-shrink-0">
                <Truck className="w-5 h-5 text-gray-900" />
              </div>
              <div>
                <span className="block font-bold text-gray-900 mb-1">Free Shipping</span>
                <span className="text-gray-500 line-clamp-2">On all orders over $50</span>
              </div>
            </div>
            <div className="flex items-start text-sm">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-gray-200 mr-4 shadow-sm flex-shrink-0">
                <Shield className="w-5 h-5 text-gray-900" />
              </div>
              <div>
                <span className="block font-bold text-gray-900 mb-1">1 Year Warranty</span>
                <span className="text-gray-500 line-clamp-2">Full coverage included</span>
              </div>
            </div>
            <div className="flex items-start text-sm">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-gray-200 mr-4 shadow-sm flex-shrink-0">
                <PackageCheck className="w-5 h-5 text-gray-900" />
              </div>
              <div>
                <span className="block font-bold text-gray-900 mb-1">Easy Returns</span>
                <span className="text-gray-500 line-clamp-2">30-day money back</span>
              </div>
            </div>
            <div className="flex items-start text-sm">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-gray-200 mr-4 shadow-sm flex-shrink-0">
                <Zap className="w-5 h-5 text-gray-900" />
              </div>
              <div>
                <span className="block font-bold text-gray-900 mb-1">Fast Processing</span>
                <span className="text-gray-500 line-clamp-2">Ships within 24 hours</span>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-10">
            <button
              onClick={() => addToCart(product)}
              className="w-full relative group bg-gray-900 border border-transparent rounded-2xl py-5 px-8 flex items-center justify-center text-lg font-bold text-white overflow-hidden shadow-xl shadow-gray-900/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative flex items-center z-10">
                <ShoppingCart className="w-6 h-6 mr-3" />
                Add to Cart
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
