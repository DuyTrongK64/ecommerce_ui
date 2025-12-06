import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../../utils/format.js';

const ProductCard = ({ product, onAddToCart }) => (
  <div className="bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full animate-fade-in">
    <div className="relative h-64 overflow-hidden bg-gray-100">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      {product.sales > 1000 && (
        <div className="absolute top-3 left-3 bg-red-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star size={10} fill="currentColor" /> BEST SELLER
        </div>
      )}
      
      {/* Quick add overlay */}
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <button 
          onClick={() => onAddToCart(product)}
          className="bg-white text-gray-900 px-6 py-2 rounded-full font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform flex items-center gap-2 hover:bg-blue-600 hover:text-white"
        >
          <ShoppingCart size={16} /> Thêm vào giỏ
        </button>
      </div>
    </div>
    
    <div className="p-4 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-1">
        <p className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</p>
        <div className="flex items-center gap-1 text-xs font-medium text-gray-700">
          <Star size={12} className="text-yellow-400 fill-yellow-400"/> 4.8
        </div>
      </div>
      <h3 className="font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-blue-600 transition-colors">{product.name}</h3>
      <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-50">
        <div>
          <span className="font-bold text-lg text-blue-600">{formatCurrency(product.price)}</span>
        </div>
        <p className="text-[10px] text-gray-400">{product.sales} đã bán</p>
      </div>
    </div>
  </div>
);

export default ProductCard;
