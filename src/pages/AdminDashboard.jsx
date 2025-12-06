import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, Package, ShoppingBag, Users, 
  Plus, Edit, Trash2, Search, Filter, Printer, Lock, Unlock, 
  DollarSign, CheckCircle, XCircle
} from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import Badge from '../components/ui/Badge.jsx';
import { formatCurrency, formatDate } from '../utils/format.js';

// --- MOCK INVOICE COMPONENT ---
const InvoiceModal = ({ order, onClose }) => {
  if (!order) return null;
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in">
        <div className="p-8 print-area">
          <div className="flex justify-between items-start mb-10 border-b-2 border-gray-100 pb-8">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">HÓA ĐƠN</h1>
              <p className="text-gray-500 mt-1 text-lg">#{order.id}</p>
            </div>
            <div className="text-right">
              <h3 className="font-bold text-2xl text-blue-600">FashionShop</h3>
              <p className="text-sm text-gray-500 mt-1">123 Đường Nguyễn Huệ, Q.1</p>
              <p className="text-sm text-gray-500">TP. Hồ Chí Minh, Việt Nam</p>
              <p className="text-sm text-gray-500">support@fashionshop.com</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 mb-10">
            <div>
              <h4 className="font-bold text-gray-900 mb-3 uppercase text-xs tracking-wider">Khách hàng</h4>
              <p className="font-medium text-lg text-gray-800">{order.customer}</p>
              <p className="text-sm text-gray-600 mt-1">Ngày đặt: {formatDate(order.date)}</p>
            </div>
            <div className="text-right">
              <h4 className="font-bold text-gray-900 mb-3 uppercase text-xs tracking-wider">Trạng thái</h4>
              <div className="inline-block">
                <Badge type={order.status === 'Đã giao' ? 'success' : 'warning'}>{order.status}</Badge>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200 mb-8">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-4 font-semibold text-gray-700 text-sm">Sản phẩm</th>
                  <th className="py-3 px-4 text-center font-semibold text-gray-700 text-sm">SL</th>
                  <th className="py-3 px-4 text-right font-semibold text-gray-700 text-sm">Đơn giá</th>
                  <th className="py-3 px-4 text-right font-semibold text-gray-700 text-sm">Thành tiền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {order.items?.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-4 px-4 text-gray-800">{item.name}</td>
                    <td className="py-4 px-4 text-center text-gray-600">{item.qty}</td>
                    <td className="py-4 px-4 text-right text-gray-600">{formatCurrency(item.price)}</td>
                    <td className="py-4 px-4 text-right font-medium text-gray-900">{formatCurrency(item.price * item.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <div className="w-1/2 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính:</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Thuế (0%):</span>
                <span>0 ₫</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-gray-200 text-xl font-bold text-gray-900">
                <span>Tổng cộng:</span>
                <span className="text-blue-600">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-400 text-sm mt-16 pt-8 border-t border-dashed border-gray-200">
            <p>Cảm ơn quý khách đã mua hàng tại FashionShop!</p>
          </div>
        </div>

        <div className="p-5 bg-gray-50 border-t flex justify-end gap-3 no-print sticky bottom-0">
          <Button variant="secondary" onClick={onClose}>Đóng</Button>
          <Button onClick={handlePrint}><Printer size={16}/> In hóa đơn</Button>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = ({ 
  products, setProducts, 
  orders, setOrders, 
  users, setUsers, 
  categories, setCategories 
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedOrder, setSelectedOrder] = useState(null); // For invoice
  const [editingProduct, setEditingProduct] = useState(null); // For add/edit
  const [showProductModal, setShowProductModal] = useState(false);

  // --- LOGIC HANDLERS ---

  // Product Logic
  const handleSaveProduct = (productData) => {
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...productData, id: p.id } : p));
    } else {
      setProducts([{ ...productData, id: Date.now(), status: 'active', sales: 0 }, ...products]);
    }
    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id) => {
    if(window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) setProducts(products.filter(p => p.id !== id));
  };

  // Order Logic
  const handleUpdateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  // User Logic
  const handleToggleUserLock = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, isLocked: !u.isLocked } : u));
  };

  // Statistics Logic
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((acc, cur) => acc + cur.total, 0);
    const totalOrders = orders.length;
    const totalProducts = products.length;
    const totalUsers = users.length;
    return { totalRevenue, totalOrders, totalProducts, totalUsers };
  }, [orders, products, users]);

  const bestSellers = useMemo(() => {
    return [...products].sort((a, b) => b.sales - a.sales).slice(0, 5);
  }, [products]);

  // --- RENDERERS ---

  const renderOverview = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><DollarSign size={24}/></div>
            <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">↑ 12%</span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Tổng doanh thu</h3>
          <p className="text-3xl font-bold text-gray-900 mt-1">{formatCurrency(stats.totalRevenue)}</p>
        </div>
        
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-xl text-purple-600"><ShoppingBag size={24}/></div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Đơn hàng</h3>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalOrders}</p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-50 rounded-xl text-orange-600"><Package size={24}/></div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Sản phẩm</h3>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalProducts}</p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 rounded-xl text-green-600"><Users size={24}/></div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Khách hàng</h3>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalUsers}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg text-gray-800 mb-6">Sản phẩm bán chạy nhất</h3>
          <div className="space-y-5">
            {bestSellers.map((p, idx) => (
              <div key={p.id} className="flex items-center gap-4">
                <span className={`font-bold w-6 h-6 flex items-center justify-center rounded-full text-xs ${idx < 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'}`}>#{idx + 1}</span>
                <img src={p.image} className="w-12 h-12 rounded-lg object-cover border border-gray-100" alt=""/>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900 line-clamp-1">{p.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-gray-500 bg-gray-100 px-1.5 rounded">{p.sales} đã bán</span>
                  </div>
                </div>
                <span className="text-sm font-bold text-blue-600">{formatCurrency(p.price)}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <h3 className="font-bold text-lg text-gray-800 mb-8">Biểu đồ doanh thu tuần</h3>
          <div className="flex items-end justify-between h-64 gap-3 mt-auto">
            {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
              <div key={i} className="w-full bg-blue-50 rounded-t-lg relative group cursor-pointer hover:bg-blue-500 transition-all duration-300 flex flex-col justify-end" style={{height: `${h}%`}}>
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 shadow-lg whitespace-nowrap z-10">
                  {h * 100}k
                  <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs font-medium text-gray-400 mt-4 border-t pt-4">
            <span>Thứ 2</span><span>Thứ 3</span><span>Thứ 4</span><span>Thứ 5</span><span>Thứ 6</span><span>Thứ 7</span><span>CN</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 animate-fade-in overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50">
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18}/>
            <input type="text" placeholder="Tìm sản phẩm..." className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 ring-blue-100 focus:border-blue-500 outline-none w-full sm:w-64 transition-all bg-white"/>
          </div>
          <div className="relative">
             <select className="pl-4 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm outline-none appearance-none bg-white hover:bg-gray-50 cursor-pointer transition-all focus:ring-2 ring-blue-100 focus:border-blue-500">
               <option value="">Tất cả danh mục</option>
               {categories.map(c => <option key={c} value={c}>{c}</option>)}
             </select>
             <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16}/>
          </div>
        </div>
        <Button onClick={() => { setEditingProduct(null); setShowProductModal(true); }}>
          <Plus size={18}/> Thêm sản phẩm
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-gray-100">
            <tr>
              <th className="px-6 py-4">Sản phẩm</th>
              <th className="px-6 py-4">Giá bán</th>
              <th className="px-6 py-4">Tồn kho</th>
              <th className="px-6 py-4">Danh mục</th>
              <th className="px-6 py-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-blue-50/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img src={p.image} className="w-12 h-12 rounded-lg object-cover border border-gray-100 shadow-sm group-hover:scale-105 transition-transform" alt=""/>
                    <span className="font-semibold text-gray-900">{p.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-blue-600">{formatCurrency(p.price)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${p.stock < 20 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {p.stock}
                  </span>
                </td>
                <td className="px-6 py-4"><Badge type="gray">{p.category}</Badge></td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => { setEditingProduct(p); setShowProductModal(true); }} className="text-gray-400 hover:text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-all"><Edit size={18}/></button>
                  <button onClick={() => handleDeleteProduct(p.id)} className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 animate-fade-in overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-gray-50/50">
        <h3 className="font-bold text-lg text-gray-800">Danh sách đơn hàng</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-gray-100">
            <tr>
              <th className="px-6 py-4">Mã đơn</th>
              <th className="px-6 py-4">Khách hàng</th>
              <th className="px-6 py-4">Tổng tiền</th>
              <th className="px-6 py-4">Ngày đặt</th>
              <th className="px-6 py-4">Trạng thái</th>
              <th className="px-6 py-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="px-6 py-4 font-bold text-gray-900">#{order.id}</td>
                <td className="px-6 py-4">
                  <div className="font-medium">{order.customer}</div>
                  <div className="text-xs text-gray-400">KH ID: {order.customerId}</div>
                </td>
                <td className="px-6 py-4 font-bold text-blue-600">{formatCurrency(order.total)}</td>
                <td className="px-6 py-4 text-gray-500">{formatDate(order.date)}</td>
                <td className="px-6 py-4">
                  <select 
                    value={order.status} 
                    onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border-none outline-none cursor-pointer transition-all hover:shadow-sm
                      ${order.status === 'Đã giao' ? 'bg-green-100 text-green-800' : 
                        order.status === 'Đã hủy' ? 'bg-red-100 text-red-800' : 
                        'bg-yellow-100 text-yellow-800'}`}
                  >
                    <option value="Chờ xử lý">Chờ xử lý</option>
                    <option value="Đang giao">Đang giao</option>
                    <option value="Đã giao">Đã giao</option>
                    <option value="Đã hủy">Đã hủy</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button size="xs" variant="secondary" onClick={() => setSelectedOrder(order)}>
                    <Printer size={14} className="mr-1.5"/> Chi tiết
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 animate-fade-in overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-gray-50/50">
        <h3 className="font-bold text-lg text-gray-800">Quản lý người dùng</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-gray-100">
            <tr>
              <th className="px-6 py-4">Tên</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Số điện thoại</th>
              <th className="px-6 py-4">Vai trò</th>
              <th className="px-6 py-4">Trạng thái</th>
              <th className="px-6 py-4 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900">{u.name}</td>
                <td className="px-6 py-4 text-gray-500">{u.email}</td>
                <td className="px-6 py-4 text-gray-500">{u.phone || '---'}</td>
                <td className="px-6 py-4">
                  <span className={`capitalize text-xs font-bold px-2 py-1 rounded border ${u.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-blue-50 text-blue-700 border-blue-100'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {u.isLocked ? <Badge type="danger">Đã khóa</Badge> : <Badge type="success">Hoạt động</Badge>}
                </td>
                <td className="px-6 py-4 text-right">
                  {u.role !== 'admin' && (
                    <button 
                      onClick={() => handleToggleUserLock(u.id)}
                      className={`flex items-center gap-1.5 ml-auto px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${u.isLocked ? 'bg-green-50 text-green-700 hover:bg-green-100' : 'bg-red-50 text-red-700 hover:bg-red-100'}`}
                    >
                      {u.isLocked ? <><Unlock size={14}/> Mở khóa</> : <><Lock size={14}/> Khóa</>}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // --- MODALS ---
  const ProductModal = () => {
    const [formData, setFormData] = useState(editingProduct || { name: '', price: '', stock: '', category: categories[0], image: '' });
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold text-xl text-gray-900">{editingProduct ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới'}</h3>
            <button onClick={() => setShowProductModal(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-all"><XCircle size={24}/></button>
          </div>
          <div className="p-8 space-y-5">
            <Input label="Tên sản phẩm" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <div className="grid grid-cols-2 gap-5">
              <Input label="Giá (VNĐ)" type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
              <Input label="Tồn kho" type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
            </div>
            <div className="mb-1">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Danh mục</label>
              <select 
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 ring-blue-500 focus:border-blue-500 bg-white transition-all"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <Input label="Link ảnh" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} placeholder="https://..." />
          </div>
          <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setShowProductModal(false)}>Hủy bỏ</Button>
            <Button onClick={() => handleSaveProduct(formData)}>
              {editingProduct ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50/30">
      <div className="flex flex-col lg:flex-row gap-8 p-4 lg:p-8 max-w-[1600px] mx-auto">
        {/* Sidebar Navigation */}
        <div className="w-full lg:w-72 flex-shrink-0 no-print">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <div className="space-y-2">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Quản lý</div>
              {[
                { id: 'overview', icon: LayoutDashboard, label: 'Tổng quan' },
                { id: 'products', icon: Package, label: 'Sản phẩm' },
                { id: 'orders', icon: ShoppingBag, label: 'Đơn hàng' },
                { id: 'users', icon: Users, label: 'Người dùng' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                    activeTab === item.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
                  }`}
                >
                  <item.icon size={20} /> {item.label}
                </button>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Hệ thống</div>
              <div className="px-4 py-2 text-sm text-gray-500 flex items-center gap-2">
                <CheckCircle size={14} className="text-green-500"/> Trạng thái: Ổn định
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'products' && renderProducts()}
          {activeTab === 'orders' && renderOrders()}
          {activeTab === 'users' && renderUsers()}
        </div>
      </div>

      {/* Modals */}
      {showProductModal && <ProductModal />}
      {selectedOrder && <InvoiceModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />}
    </div>
  );
};

export default AdminDashboard;
