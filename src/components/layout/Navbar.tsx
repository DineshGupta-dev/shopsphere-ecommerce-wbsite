import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
  ];

  return (
    <nav 
      className={`fixed top-0 inset-x-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-extrabold tracking-tighter text-gray-900 font-display flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-sm rotate-45"></div>
              </div>
              ShopSphere
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 justify-center space-x-1 pl-12 border-l border-transparent">
             <div className="flex items-center space-x-2 bg-gray-100/50 backdrop-blur px-2 py-1.5 rounded-full border border-gray-200/50">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link 
                      key={link.path} 
                      to={link.path} 
                      className={`relative px-4 py-1.5 text-sm font-medium transition-all duration-200 rounded-full ${
                        isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className="absolute inset-0 bg-white rounded-full shadow-sm"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{link.name}</span>
                    </Link>
                  );
                })}
             </div>
          </div>

          {/* Desktop Right Side Menu */}
          <div className="hidden md:flex items-center space-x-5">
            <Link to="/cart" className="text-gray-600 hover:text-gray-900 relative p-2 transition-colors">
              <ShoppingCart className="h-5 w-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-gray-900 rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {user ? (
              <div className="relative group cursor-pointer inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 p-2">
                <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
                  <User className="h-4 w-4 text-gray-500" />
                </div>
                <div className="absolute right-0 top-full mt-2 w-56 bg-white/90 backdrop-blur-xl border border-gray-200/80 rounded-2xl shadow-xl shadow-gray-200/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                  <div className="p-3 border-b border-gray-100">
                     <span className="block text-sm font-bold text-gray-900 truncate">{user.name}</span>
                     <span className="block text-xs text-gray-500 truncate">{user.email}</span>
                  </div>
                  <div className="p-2 flex flex-col gap-1">
                    <Link to="/my-orders" className="block px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">My Orders</Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="block px-3 py-2 rounded-xl text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 transition-colors">Admin Dashboard</Link>
                    )}
                  </div>
                  <div className="p-2 border-t border-gray-100">
                    <button onClick={async () => { await logout(); navigate('/'); }} className="block w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors">Log Out</button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors px-3 py-2">Log In</Link>
                <Link to="/register" className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-full shadow-sm text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-all hover:scale-105 active:scale-95">Register</Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <Link to="/cart" className="text-gray-600 relative p-2">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-gray-900 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-gray-900 focus:outline-none p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-lg origin-top"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  onClick={toggleMenu} 
                  to={link.path} 
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                     location.pathname === link.path ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="h-px bg-gray-100 my-4" />
              
              {user ? (
                <>
                  <div className="px-4 py-2 mb-2">
                    <p className="text-sm font-bold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <Link onClick={toggleMenu} to="/my-orders" className="block px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50">My Orders</Link>
                  {user.role === 'admin' && (
                    <Link onClick={toggleMenu} to="/admin" className="block px-4 py-3 rounded-xl text-base font-medium text-indigo-600 hover:bg-indigo-50">Admin Dashboard</Link>
                  )}
                  <button onClick={async () => { await logout(); navigate('/'); toggleMenu(); }} className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-red-600 hover:bg-red-50">Log Out</button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link onClick={toggleMenu} to="/login" className="block text-center px-4 py-3 rounded-full border border-gray-200 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors">Log In</Link>
                  <Link onClick={toggleMenu} to="/register" className="block text-center px-4 py-3 rounded-full text-base font-semibold text-white bg-gray-900 border border-transparent transition-colors">Register</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
