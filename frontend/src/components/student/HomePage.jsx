import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FiPrinter, FiShoppingBag, FiClock, FiTrendingUp } from 'react-icons/fi';
import Navbar from '../components/common/Navbar';

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    { icon: FiPrinter, title: 'Print Services', desc: 'Upload & print documents instantly', color: 'from-blue-500 to-cyan-500' },
    { icon: FiShoppingBag, title: 'Stationery', desc: 'Browse & order stationery items', color: 'from-purple-500 to-pink-500' },
    { icon: FiClock, title: 'Schedule Pickup', desc: 'Choose your convenient time', color: 'from-green-500 to-emerald-500' },
    { icon: FiTrendingUp, title: 'Track Orders', desc: 'Real-time order status updates', color: 'from-orange-500 to-red-500' }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-900 to-blue-900/20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Book Your Products</span>
              <br />
              <span className="text-white">Earlier & Save Time</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Pre-book print jobs and stationery items from our campus store. 
              Schedule pickup at your convenience and never miss a class!
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              {isAuthenticated ? (
                <>
                  <Link to="/print" className="btn-primary text-lg px-8 py-4">
                    <FiPrinter className="inline mr-2" />
                    Start Printing
                  </Link>
                  <Link to="/stationery" className="btn-secondary text-lg px-8 py-4">
                    <FiShoppingBag className="inline mr-2" />
                    Shop Stationery
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register" className="btn-primary text-lg px-8 py-4">
                    Get Started Free
                  </Link>
                  <Link to="/login" className="btn-secondary text-lg px-8 py-4">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-20"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 text-center group cursor-pointer"
              >
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${feature.color} p-3 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;