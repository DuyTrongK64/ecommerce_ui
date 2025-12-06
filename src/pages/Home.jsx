import React from 'react';
import { ShoppingBag, TrendingUp, Filter, Zap, ArrowRight } from 'lucide-react';
import ProductCard from '../components/products/ProductCard.jsx';
import Button from '../components/ui/Button.jsx';

const Home = ({ 
  products, searchQuery, addToCart, 
  bestSellers, forYouProducts, visibleProducts, setView 
}) => {

  return (
    <div className="animate-fade-in space-y-16 pb-10">
      {/* Banner */}
      {!searchQuery && (
        <div className="relative overflow-hidden rounded-3xl bg-gray-900 text-white shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 opacity-90"></div>
          {/* Abstract Shapes */}
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          
          <div className="relative z-10 p-10 md:p-20 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl space-y-6 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-xs font-bold tracking-wider text-blue-200">
                <Zap size={14} className="text-yellow-400 fill-yellow-400" />
                BỘ SƯU TẬP MỚI 2024
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
                Phong Cách <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-200">Thời Thượng</span>
              </h1>
              <p className="text-blue-100 text-lg md:text-xl font-light max-w-md mx-auto md:mx-0">
                Khám phá những xu hướng thời trang mới nhất. Tự tin thể hiện cá tính với bộ sưu tập độc quyền.
              </p>
              <div className="flex gap-4 justify-center md:justify-start pt-4">
                <Button variant="warning" className="px-8 py-4 text-base font-bold shadow-lg shadow-yellow-500/20 transform hover:-translate-y-1 transition-transform">
                  Khám phá ngay
                </Button>
                <Button variant="secondary" className="px-8 py-4 text-base font-bold bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-md">
                  Tìm hiểu thêm
                </Button>
              </div>
            </div>
            
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent z-10 rounded-2xl"></div>
              <ShoppingBag size={280} className="text-white/10 transform rotate-12 drop-shadow-2xl" />
            </div>
          </div>
        </div>
      )}

      {/* Best Sellers Preview */}
      {!searchQuery && (
        <section>
          <div className="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
             <div>
               <h2 className="text-2xl font-bold flex items-center gap-3 text-gray-900">
                 <div className="p-2 bg-red-50 rounded-lg text-red-500"><TrendingUp size={24}/></div>
                 Sản phẩm bán chạy
               </h2>
               <p className="text-gray-500 text-sm mt-2 ml-1">Top sản phẩm được yêu thích nhất tuần qua</p>
             </div>
             <button 
               onClick={() => setView('best-sellers')} 
               className="group flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors px-4 py-2 rounded-lg hover:bg-blue-50"
             >
               Xem tất cả <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
             </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {bestSellers.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        </section>
      )}

      {/* All Products */}
      <section>
        <div className="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {searchQuery ? `Kết quả cho: "${searchQuery}"` : "Dành riêng cho bạn"}
            </h2>
            {!searchQuery && <p className="text-gray-500 text-sm mt-2">Các sản phẩm mới cập nhật dành cho phong cách của bạn</p>}
          </div>
           <div className="flex items-center gap-4">
              {!searchQuery && (
                <button 
                  onClick={() => setView('for-you')} 
                  className="group flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors px-4 py-2 rounded-lg hover:bg-blue-50"
                >
                  Xem tất cả <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
                </button>
              )}
              <button className="flex items-center gap-2 text-sm bg-white border border-gray-200 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-all font-medium shadow-sm hover:shadow-md hover:border-gray-300">
                <Filter size={16}/> Lọc
              </button>
           </div>
        </div>
        
        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {(searchQuery ? visibleProducts : forYouProducts.slice(0, 8)).map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        ) : (
           <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
               <ShoppingBag size={32} className="text-gray-400"/>
             </div>
             <p className="text-gray-500 font-medium text-lg">Không tìm thấy sản phẩm nào phù hợp.</p>
             <Button variant="secondary" className="mt-6" onClick={() => window.location.reload()}>Tải lại trang</Button>
           </div>
        )}
      </section>
    </div>
  );
};

export default Home;
