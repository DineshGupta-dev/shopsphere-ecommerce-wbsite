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
  const weightLabels = ['1kg', '500g', '1L', 'Pack'];
  const weightLabel = weightLabels[Number(product.id) % weightLabels.length] || 'Pack';

  return (
    <div className="group flex flex-col bg-white rounded-[28px] overflow-hidden border border-[#DCFCE7] shadow-sm hover:shadow-[0_20px_45px_rgba(22,163,74,0.12)] transition-all duration-300 h-full">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F0FDF4] flex-shrink-0 p-4">
        <Link to={`/products/${product.id}`} className="block w-full h-full relative rounded-[24px] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>
        <div className="absolute top-5 left-5 flex flex-col gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#166534] bg-white/90 px-3 py-1 rounded-full shadow-sm border border-[#DCFCE7]">
            {product.category}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b45309] bg-[#ffedd5] px-3 py-1 rounded-full shadow-sm">
            Fresh Pick
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <Link to={`/products/${product.id}`} className="block mb-3 group-hover:text-[#16A34A] transition-colors">
          <h3 className="text-lg font-bold text-[#111827] line-clamp-1 font-display">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-[#4B5563] mb-5 line-clamp-2 leading-relaxed flex-grow">
          {product.description}
        </p>
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#065f46] bg-[#DCFCE7] px-3 py-1 rounded-full">
            {weightLabel}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#b45309] bg-[#fef3c7] px-3 py-1 rounded-full">
            Best Value
          </span>
        </div>
        <div className="flex items-center justify-between mt-auto gap-4">
          <span className="text-xl font-bold text-[#16A34A]">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center justify-center w-12 h-12 bg-[#16A34A] text-white rounded-full hover:bg-[#15803d] transition-colors flex-shrink-0"
            aria-label="Add to Cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
