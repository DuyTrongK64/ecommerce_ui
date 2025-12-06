import React, { useState, useMemo } from 'react';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_COMPLAINTS, INITIAL_USERS, INITIAL_CATEGORIES } from './data/mockData.js';
import { formatCurrency } from './utils/format.js';

// Layouts & UI
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import CartSidebar from './components/cart/CartSidebar.jsx';

// Pages
import AuthScreen from './pages/Auth.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import ProductListPage from './pages/ProductListPage.jsx';
import Home from './pages/Home.jsx';

const App = () => {
  // Global State
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);
  
  const [user, setUser] = useState(null); 
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [view, setView] = useState('home'); 

  // --- Business Logic ---

  // Products Filter
  const visibleProducts = useMemo(() => {
    return products
      .filter(p => p.status === 'active')
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [products, searchQuery]);

  const bestSellers = useMemo(() => {
    return visibleProducts.filter(p => p.sales > 1000).sort((a, b) => b.sales - a.sales);
  }, [visibleProducts]);

  const forYouProducts = useMemo(() => {
    return visibleProducts.filter(p => p.sales <= 1000);
  }, [visibleProducts]);

  // Cart
  const addToCart = (product) => {
    if (!user) {
      if(window.confirm("Vui lòng đăng nhập để mua hàng!")) setView('auth');
      return;
    }
    if (user.role === 'admin') {
      alert("Tài khoản Admin không dùng để mua hàng.");
      return;
    }
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    // Simple animation trigger or toast could go here
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert(`Đặt hàng thành công! Tổng tiền: ${formatCurrency(cartTotal)}. Mã đơn: DH${Math.floor(Math.random()*10000)}`);
    setCart([]);
    setShowCart(false);
  };

  // Auth
  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.role === 'admin') setView('admin-dash');
    else setView('home');
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
    setCart([]);
  };

  // --- Route Rendering ---
  const renderContent = () => {
    if (view === 'auth') return <AuthScreen onLogin={handleLogin} />;
    
    if (view === 'admin-dash') {
      return user?.role === 'admin' ? (
        <AdminDashboard 
          products={products} setProducts={setProducts}
          orders={orders} setOrders={setOrders}
          users={users} setUsers={setUsers}
          categories={categories} setCategories={setCategories}
          complaints={complaints} setComplaints={setComplaints}
        /> 
      ) : <div className="text-center p-10">Bạn không có quyền truy cập trang này.</div>;
    }

    if (view === 'user-dashboard') {
      return user ? (
        <UserDashboard user={user} orders={orders} />
      ) : <div className="text-center p-10">Vui lòng đăng nhập.</div>;
    }

    if (view === 'best-sellers') {
      return <ProductListPage title="Sản phẩm bán chạy" products={bestSellers} onBack={() => setView('home')} onAddToCart={addToCart} />;
    }

    if (view === 'for-you') {
      return <ProductListPage title="Dành cho bạn" products={forYouProducts} onBack={() => setView('home')} onAddToCart={addToCart} />;
    }

    return (
      <Home 
        products={products} 
        searchQuery={searchQuery}
        addToCart={addToCart}
        bestSellers={bestSellers}
        forYouProducts={forYouProducts}
        visibleProducts={visibleProducts}
        setView={setView}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gray-50/50 font-sans text-gray-900 flex flex-col">
      <Navbar 
        cartCount={cart.length} 
        user={user} 
        onLogout={handleLogout} 
        setView={setView}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        setShowCart={setShowCart}
      />
      
      {/* Cart Sidebar */}
      <CartSidebar 
        showCart={showCart} 
        setShowCart={setShowCart}
        cart={cart}
        removeFromCart={removeFromCart}
        handleCheckout={handleCheckout}
        cartTotal={cartTotal}
      />

      <main className="max-w-7xl mx-auto px-4 py-8 flex-grow w-full">
        {renderContent()}
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
