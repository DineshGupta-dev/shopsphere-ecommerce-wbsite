import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, ShoppingBag, Menu, X, User, ChevronDown, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
  ];

  const categories = [
    'Fruits & Vegetables',
    'Dairy & Bakery',
    'Snacks',
    'Beverages',
    'Household',
    'Daily Essentials',
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleCategories = () => setIsCategoriesOpen(!isCategoriesOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 inset-x-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-3 text-xl font-extrabold tracking-tight text-[#111827] font-display">
              <div className="w-10 h-10 rounded-2xl bg-[#16A34A] flex items-center justify-center shadow-md shadow-[#16a34a]/20 text-white">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="text-left leading-tight">
                <div>FreshMart Supermarket</div>
                <div className="text-xs text-[#166534] font-medium">Fresh Products. Everyday Savings.</div>
              </div>
            </Link>
          </div>

          <div className="hidden xl:flex flex-1 items-center justify-center gap-4 relative">
            <button
              onClick={toggleCategories}
              className="inline-flex items-center gap-2 rounded-full border border-[#DCFCE7] bg-white px-4 py-2 text-sm font-semibold text-[#111827] shadow-sm transition-all hover:border-[#16A34A] hover:bg-[#DCFCE7]/90"
            >
              Categories
              <ChevronDown className={`h-4 w-4 transition-transform ${isCategoriesOpen ? 'rotate-180' : ''}`} />
            </button>

            <div className="flex items-center space-x-2 bg-white/85 backdrop-blur-md px-3 py-2 rounded-full border border-[#D1FAE5] shadow-sm">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-1.5 text-sm font-medium transition-all duration-200 rounded-full ${
                      isActive ? 'text-[#111827]' : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-[#DCFCE7] rounded-full shadow-sm"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </div>

            <AnimatePresence>
              {isCategoriesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute left-0 top-full mt-3 w-72 rounded-3xl border border-[#D1FAE5] bg-white shadow-2xl p-4 grid grid-cols-2 gap-3"
                >
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to="/products"
                      onClick={() => setIsCategoriesOpen(false)}
                      className="rounded-2xl px-3 py-2 text-sm text-[#374151] hover:bg-[#DCFCE7] hover:text-[#065f46] transition"
                    >
                      {category}
                    </Link>
                  ))}
                  <button
                    onClick={() => setIsCategoriesOpen(false)}
                    className="col-span-2 inline-flex items-center justify-between rounded-2xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#15803d] transition"
                  >
                    Browse all groceries
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden md:flex items-center space-x-5">
            <Link to="/cart" className="text-[#374151] hover:text-[#111827] relative p-2 transition-colors">
              <ShoppingCart className="h-5 w-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-[#16A34A] rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {user ? (
              <div className="relative group cursor-pointer inline-flex items-center space-x-2 text-[#374151] hover:text-[#111827] p-2">
                <div className="w-8 h-8 rounded-full bg-[#DCFCE7] border border-[#DCFCE7] flex items-center justify-center overflow-hidden">
                  <User className="h-4 w-4 text-[#16A34A]" />
                </div>
                <div className="absolute right-0 top-full mt-2 w-56 bg-white/95 backdrop-blur-xl border border-[#D1FAE5] rounded-2xl shadow-xl shadow-[#16A34A]/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                  <div className="p-3 border-b border-[#ECFDF5]">
                     <span className="block text-sm font-bold text-[#111827] truncate">{user.name}</span>
                     <span className="block text-xs text-[#4B5563] truncate">{user.email}</span>
                  </div>
                  <div className="p-2 flex flex-col gap-1">
                    <Link to="/my-orders" className="block px-3 py-2 rounded-xl text-sm font-medium text-[#374151] hover:text-[#111827] hover:bg-[#ECFDF5] transition-colors">My Orders</Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="block px-3 py-2 rounded-xl text-sm font-medium text-[#16A34A] hover:text-[#0f766e] hover:bg-[#DCFCE7] transition-colors">Admin Dashboard</Link>
                    )}
                  </div>
                  <div className="p-2 border-t border-[#ECFDF5]">
                    <button onClick={async () => { await logout(); navigate('/'); }} className="block w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-[#dc2626] hover:bg-[#fee2e2] hover:text-[#b91c1c] transition-colors">Log Out</button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="text-sm font-semibold text-[#4B5563] hover:text-[#111827] transition-colors px-3 py-2">Log In</Link>
                <Link to="/register" className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#16A34A] text-sm font-semibold text-white shadow-sm shadow-[#16a34a]/20 hover:bg-[#15803d] transition-all hover:scale-105 active:scale-95">Register</Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <Link to="/cart" className="text-[#374151] relative p-2">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-[#16A34A] rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={toggleMenu}
              className="text-[#374151] hover:text-[#111827] focus:outline-none p-2 rounded-full hover:bg-[#DCFCE7] transition-colors"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-[#DCFCE7] shadow-lg origin-top"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  onClick={toggleMenu} 
                  to={link.path} 
                  className={`block px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                     location.pathname === link.path ? 'bg-[#DCFCE7] text-[#065f46]' : 'text-[#374151] hover:bg-[#ECFDF5]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="rounded-3xl bg-[#F0FDF4] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#166534] mb-3">Popular Categories</p>
                <div className="grid grid-cols-2 gap-2">
                  {categories.slice(0, 6).map((category) => (
                    <Link
                      key={category}
                      onClick={toggleMenu}
                      to="/products"
                      className="rounded-2xl bg-white px-3 py-2 text-sm text-[#065f46] hover:bg-[#DCFCE7] transition"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="h-px bg-[#D1FAE5] my-4" />
              {user ? (
                <>
                  <div className="px-4 py-2 mb-2">
                    <p className="text-sm font-bold text-[#111827]">{user.name}</p>
                    <p className="text-xs text-[#6B7280]">{user.email}</p>
                  </div>
                  <Link onClick={toggleMenu} to="/my-orders" className="block px-4 py-3 rounded-2xl text-base font-medium text-[#374151] hover:bg-[#ECFDF5]">My Orders</Link>
                  {user.role === 'admin' && (
                    <Link onClick={toggleMenu} to="/admin" className="block px-4 py-3 rounded-2xl text-base font-medium text-[#16A34A] hover:bg-[#DCFCE7]">Admin Dashboard</Link>
                  )}
                  <button onClick={async () => { await logout(); navigate('/'); toggleMenu(); }} className="block w-full text-left px-4 py-3 rounded-2xl text-base font-medium text-[#dc2626] hover:bg-[#fee2e2]">Log Out</button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link onClick={toggleMenu} to="/login" className="block text-center px-4 py-3 rounded-full border border-[#DCFCE7] text-sm font-semibold text-[#374151] hover:bg-[#ECFDF5] transition">Log In</Link>
                  <Link onClick={toggleMenu} to="/register" className="block text-center px-4 py-3 rounded-full bg-[#16A34A] text-sm font-semibold text-white hover:bg-[#15803d] transition">Register</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
