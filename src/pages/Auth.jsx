import React, { useState } from 'react';
import { User, Lock, AlertCircle, Mail } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import { INITIAL_USERS } from '../data/mockData.js';

const AuthScreen = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (isRegister) {
      // Logic đăng ký giả lập (mặc định là user)
      const newUser = { id: Date.now(), ...formData, role: 'user', isLocked: false };
      onLogin(newUser);
    } else {
      // Logic đăng nhập giả lập
      const user = INITIAL_USERS.find(u => u.email === formData.email && u.password === formData.password);
      if (user) {
        if (user.isLocked) {
          setError("Tài khoản của bạn đã bị khóa. Vui lòng liên hệ admin.");
        } else {
          onLogin(user);
        }
      } else {
        setError("Email hoặc mật khẩu không đúng!");
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[85vh] animate-fade-in p-4 bg-gradient-to-br from-blue-50 to-indigo-50/50">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/50 backdrop-blur-sm">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200 transform rotate-3 hover:rotate-0 transition-all duration-300">
            {isRegister ? <User size={40} className="text-white" /> : <Lock size={40} className="text-white" />}
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">{isRegister ? 'Tạo tài khoản' : 'Đăng nhập'}</h2>
          <p className="text-gray-500 text-sm">Chào mừng đến với FashionShop Pro</p>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 flex items-start gap-3 border border-red-100 animate-fade-in"><AlertCircle size={18} className="shrink-0 mt-0.5" /> {error}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          {isRegister && (
            <Input label="Họ và tên" placeholder="Ví dụ: Nguyễn Văn A" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required/>
          )}
          <Input label="Email" type="email" placeholder="name@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required/>
          <Input label="Mật khẩu" type="password" placeholder="••••••" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required/>
          
          <Button type="submit" className="w-full py-3.5 text-base font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transform hover:-translate-y-0.5 transition-all" size="lg">
            {isRegister ? 'Đăng ký ngay' : 'Đăng nhập'}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm pt-6 border-t border-gray-100">
          <p className="text-gray-500">
            {isRegister ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'} 
            <button onClick={() => {setIsRegister(!isRegister); setError('');}} className="ml-2 text-blue-600 font-bold hover:text-blue-700 transition-colors">
              {isRegister ? 'Đăng nhập' : 'Đăng ký ngay'}
            </button>
          </p>
        </div>
        
        <div className="mt-8 bg-gray-50/50 p-5 rounded-xl text-xs text-gray-500 text-center space-y-2 border border-gray-100">
          <p className="font-bold text-gray-700 mb-3 uppercase tracking-wider text-[10px]">Tài khoản Demo</p>
          <div className="flex justify-center gap-4">
            <div className="bg-white px-3 py-2 rounded border border-gray-200 shadow-sm">
              <p className="font-bold text-blue-600">Admin</p>
              <p>admin@shop.com</p>
              <p>123</p>
            </div>
            <div className="bg-white px-3 py-2 rounded border border-gray-200 shadow-sm">
              <p className="font-bold text-green-600">User</p>
              <p>user@shop.com</p>
              <p>123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
