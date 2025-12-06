import React from 'react';
import { ShoppingBag, MapPin, Phone, User } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/format';
import Badge from '../components/ui/Badge';

const UserDashboard = ({ user, orders }) => {
  const myOrders = orders.filter(o => o.customerId === user.id);

  return (
    <div className="animate-fade-in max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Tài khoản của tôi</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-500 text-sm">{user.email}</p>
              <div className="mt-4 flex gap-2">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium capitalize border border-blue-100">
                  Thành viên
                </span>
              </div>
            </div>
            
            <div className="mt-8 space-y-4 border-t border-gray-100 pt-6">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone size={18} className="text-gray-400"/>
                <span>{user.phone || '09xx xxx xxx'}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin size={18} className="text-gray-400"/>
                <span>Chưa cập nhật địa chỉ</span>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
              <User size={18}/> Thống kê mua sắm
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-700">Tổng đơn hàng</span>
                <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-100">{myOrders.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-700">Đã chi tiêu</span>
                <span className="font-bold text-blue-900">{formatCurrency(myOrders.reduce((acc, o) => acc + o.total, 0))}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                <ShoppingBag size={20} className="text-blue-600"/> Lịch sử đặt hàng
              </h3>
            </div>
            
            <div className="divide-y divide-gray-100">
              {myOrders.length > 0 ? myOrders.map(order => (
                <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">#{order.id}</span>
                        <span className="text-xs text-gray-300">•</span>
                        <span className="text-sm text-gray-500">{formatDate(order.date)}</span>
                      </div>
                    </div>
                    <div className="scale-90 origin-right">
                      <Badge type={order.status === 'Đã giao' ? 'success' : order.status === 'Đã hủy' ? 'danger' : 'warning'}>
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4 bg-gray-50/50 p-4 rounded-xl">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          <span className="font-bold text-gray-900">{item.qty}x</span> {item.name}
                        </span>
                        <span className="text-gray-900 font-medium">{formatCurrency(item.price * item.qty)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-sm text-gray-500">Tổng tiền</span>
                    <span className="text-lg font-bold text-blue-600">{formatCurrency(order.total)}</span>
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center text-gray-500 flex flex-col items-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag size={32} className="text-gray-300"/>
                  </div>
                  <p className="font-medium">Bạn chưa có đơn hàng nào.</p>
                  <p className="text-sm text-gray-400 mt-1">Hãy dạo một vòng và mua sắm nhé!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
