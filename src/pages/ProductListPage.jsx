import React from 'react';
import { ArrowLeft } from 'lucide-react';
import ProductCard from '../components/products/ProductCard.jsx';

const ProductListPage = ({ title, products, onBack, onAddToCart }) => {
  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 sticky top-20 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-blue-600">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-500 text-sm">Hiển thị {products.length} sản phẩm chất lượng</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductListPage;
