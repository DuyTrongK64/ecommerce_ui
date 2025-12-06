import React from 'react';
import { Search, ShoppingBag, LogOut, LayoutDashboard, User } from 'lucide-react';
import Button from '../ui/Button.jsx';

const Navbar = ({ cartCount, user, onLogout, setView, searchQuery, setSearchQuery, setShowCart }) => (
  <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 no-print">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView('home')}>
        <div className="bg-black text-white p-1.5 rounded-lg font-bold group-hover:bg-blue-600 transition-colors">FS</div>
        <span className="font-bold text-xl tracking-tight hidden sm:block group-hover:text-blue-600 transition-colors">FashionShop</span>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-md relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Tìm kiếm sản phẩm..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-100/50 border border-transparent hover:bg-white hover:border-gray-200 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-full text-sm outline-none transition-all"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if(setView) setView('home');
          }}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {user?.role !== 'admin' && (
          <button className="relative text-gray-700 hover:text-blue-600 transition-colors p-2 hover:bg-gray-100 rounded-full" onClick={() => setShowCart(true)}>
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        )}
        
        {user ? (
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            {/* Nút Điều hướng Dashboard */}
            {user.role === 'admin' ? (
              <Button size="sm" onClick={() => setView('admin-dash')} variant='primary' className="hidden sm:flex">
                <LayoutDashboard size={16}/> Quản trị
              </Button>
            ) : (
              <Button size="sm" onClick={() => setView('user-dashboard')} variant='secondary' className="hidden sm:flex">
                <User size={16}/> Tài khoản
              </Button>
            )}
            
            {/* Avatar & Thông tin người dùng */}
            <div 
              className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg transition-all group"
              onClick={() => setView(user.role === 'admin' ? 'admin-dash' : 'user-dashboard')}
              title="Vào trang cá nhân"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm group-hover:shadow-md transition-shadow">
                {user.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-sm">
                <p className="font-medium leading-none group-hover:text-blue-600 transition-colors">{user.name}</p>
                <p className="text-xs text-gray-500 mt-0.5 capitalize">{user.role === 'admin' ? 'Administrator' : 'Thành viên'}</p>
              </div>
            </div>

            <button onClick={onLogout} className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-all ml-1" title="Đăng xuất">
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Button size="sm" onClick={() => setView('auth')}>Đăng nhập</Button>
        )}
      </div>
    </div>
  </header>
);

export default Navbar;
