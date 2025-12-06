import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Heart } from 'lucide-react';

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 mt-20 no-print">
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <div className="bg-white text-black p-1.5 rounded font-bold text-sm">FS</div>
            <span className="font-bold text-xl tracking-tight">FashionShop</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Thương hiệu thời trang hàng đầu dành cho giới trẻ. Chúng tôi cam kết mang đến những sản phẩm chất lượng, xu hướng mới nhất với giá cả hợp lý.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-all"><Facebook size={18} /></a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 hover:text-white transition-all"><Instagram size={18} /></a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-sky-500 hover:text-white transition-all"><Twitter size={18} /></a>
          </div>
        </div>
        
        <div>
          <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-wider">Khám phá</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Trang chủ</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Về chúng tôi</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Blog thời trang</a></li>
            <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Tuyển dụng</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-wider">Hỗ trợ khách hàng</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Hướng dẫn mua hàng</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Chính sách đổi trả</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Bảo mật thông tin</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Câu hỏi thường gặp</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-wider">Liên hệ</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 flex-shrink-0 text-gray-500" />
              <span>123 Đường Nguyễn Huệ, Quận 1,<br/>TP. Hồ Chí Minh, Việt Nam</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="flex-shrink-0 text-gray-500" />
              <span className="font-medium text-white">0909 123 456</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="flex-shrink-0 text-gray-500" />
              <span>support@fashionshop.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>&copy; 2024 FashionShop. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Thiết kế bởi <span className="text-white font-medium">Admin Team</span> với <Heart size={14} className="text-red-500 fill-current animate-pulse" />
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
