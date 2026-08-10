import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, FiPrinter, FiShoppingBag, FiUser, FiLogOut, 
  FiMenu, FiX, FiShoppingCart, FiChevronDown, FiSettings, FiArrowLeft
} from 'react-icons/fi';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navLinks = isAuthenticated ? [
    { to: '/', icon: FiHome, label: 'Home' },
    { to: '/print', icon: FiPrinter, label: 'Print' },
    { to: '/stationery', icon: FiShoppingBag, label: 'Stationery' },
  ] : [];

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  const isHomePage = location.pathname === '/';
  const isAdminPage = location.pathname.startsWith('/admin');
  const handleBack = () => {
    navigate(isAdminPage ? '/admin/dashboard' : '/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-t-0 border-x-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <FiPrinter className="text-white text-xl" />
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:block">Nithya X&amp;S</span>
          </Link>

          {!isHomePage && (
            <button
              onClick={handleBack}
              className="nav-link flex items-center space-x-1 !px-2"
              title={isAdminPage ? 'Back to Admin Dashboard' : 'Back to Home'}
            >
              <FiArrowLeft className="w-4 h-4" />
              <span className="hidden lg:inline">Back</span>
            </button>
          )}

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="nav-link flex items-center space-x-2"
              >
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-1 sm:space-x-3">
            {/* Cart */}
            {isAuthenticated && (
              <Link to="/cart" className="relative nav-link !px-3">
                <FiShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative flex items-center gap-1">
                <Link
                  to={isAdmin ? '/admin/dashboard' : '/profile'}
                  className="hidden sm:flex items-center gap-1 nav-link !px-2"
                  title={isAdmin ? 'Open Admin Panel' : 'Open Profile'}
                >
                  <FiUser className="w-4 h-4" />
                  <span>{isAdmin ? 'Admin Panel' : 'Profile'}</span>
                </Link>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 nav-link !px-2 sm:!px-3"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="hidden sm:inline text-sm text-gray-200">Hi, {user?.name?.split(' ')[0] || 'User'}</span>
                  <FiChevronDown className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-xl border border-white/15 bg-slate-950/95 p-2 shadow-2xl backdrop-blur-xl"
                    >
                      <div className="px-3 py-3 border-b border-white/10">
                        <p className="text-white font-medium truncate">{user?.name}</p>
                        <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                      </div>
                      
                      <Link
                        to={isAdmin ? '/admin/dashboard' : '/profile'}
                        className="mt-2 flex items-center space-x-2 w-full px-3 py-2.5 text-gray-200 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        {isAdmin ? <FiSettings /> : <FiUser />}
                        <span>{isAdmin ? 'Admin Panel' : 'Profile'}</span>
                      </Link>
                      
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 w-full px-3 py-2.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                      >
                        <FiLogOut />
                        <span>Logout</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="btn-secondary text-sm px-3 sm:px-4 py-2">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary text-sm px-3 sm:px-4 py-2">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-300 hover:text-white p-2"
            >
              {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10"
          >
            <div className="px-4 py-2 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center space-x-3 px-3 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <link.icon className="w-5 h-5" />
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
