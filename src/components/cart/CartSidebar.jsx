import React from 'react';
import { ShoppingCart, X, ShoppingBag, Trash2 } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { formatCurrency } from '../../utils/format.js';

const CartSidebar = ({ showCart, setShowCart, cart, removeFromCart, handleCheckout, cartTotal }) => {
  if (!showCart) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end no-print">
      {/* Backdrop with fade in */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" 
        onClick={() => setShowCart(false)}
      ></div>
      
      {/* Drawer with slide in */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="p-5 border-b flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
            <ShoppingCart size={22} className="text-blue-600"/> Giỏ hàng <span className="text-gray-400 font-normal text-base">({cart.length})</span>
          </h2>
          <button onClick={() => setShowCart(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-red-500"><X size={22}/></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-3/4 text-center text-gray-500">
              <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={40} className="text-gray-400" />
              </div>
              <p className="text-lg font-medium text-gray-700">Giỏ hàng của bạn đang trống</p>
              <p className="text-sm mt-1 max-w-[200px]">Hãy khám phá các sản phẩm mới nhất và thêm vào đây nhé!</p>
              <button onClick={() => setShowCart(false)} className="mt-6 text-blue-600 font-bold hover:underline">Tiếp tục mua sắm</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-3 bg-white rounded-xl shadow-sm border border-gray-100 group">
                <div className="w-20 h-20 rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                  <img src={item.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                    <p className="text-gray-500 text-xs mt-0.5">{item.category}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-blue-600">{formatCurrency(item.price)}</span>
                      <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600 font-medium">x{item.qty}</span>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)} 
                      className="p-1.5 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                      title="Xóa sản phẩm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between mb-2 text-gray-600 text-sm">
              <span>Tạm tính:</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            <div className="flex justify-between mb-6 text-xl font-bold text-gray-900">
              <span>Tổng cộng:</span>
              <span className="text-blue-600">{formatCurrency(cartTotal)}</span>
            </div>
            <Button className="w-full py-3.5 text-base font-bold shadow-lg shadow-blue-200" size="lg" onClick={handleCheckout}>
              Thanh toán ngay
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
