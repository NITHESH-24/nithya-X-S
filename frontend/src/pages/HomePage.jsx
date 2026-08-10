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
      <div className="min-h-screen flex items-center justify-center p-4 pt-24">
      <div className="glass-card w-full max-w-4xl p-6 sm:p-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
          Book Your Products Earlier
        </h1>
        <p className="text-gray-300 text-lg mb-8">
          Pre-book print jobs and stationery items from our campus store.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          {isAuthenticated ? (
            <>
              <Link to="/print" className="btn-primary">
                <FiPrinter className="inline mr-2" />
                Start Printing
              </Link>
              <Link to="/stationery" className="btn-secondary">
                <FiShoppingBag className="inline mr-2" />
                Shop Stationery
              </Link>
            </>
          ) : (
            <>
              <Link to="/explore" className="btn-primary">
                Explore Now
              </Link>
            </>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
          {features.map((feature, index) => (
            <div key={index} className="glass-card p-4 text-center">
              <div className={'w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ' + feature.color + ' p-2 flex items-center justify-center mb-2'}>
                <feature.icon className="text-white text-xl" />
              </div>
              <h3 className="text-white font-semibold">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};

export default HomePage;
