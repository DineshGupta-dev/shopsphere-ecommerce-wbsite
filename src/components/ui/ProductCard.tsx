import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
  key?: React.Key;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col bg-white rounded-3xl overflow-hidden hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 border border-gray-100/80 h-full">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 flex-shrink-0 p-4">
        <Link to={`/products/${product.id}`} className="block w-full h-full relative rounded-2xl overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>
        <div className="absolute top-6 left-6">
          <span className="text-[10px] font-bold tracking-wider uppercase text-gray-900 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <Link to={`/products/${product.id}`} className="block mb-2 group-hover:text-indigo-600 transition-colors">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1 font-display">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed flex-grow">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-colors flex-shrink-0"
            aria-label="Add to Cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
