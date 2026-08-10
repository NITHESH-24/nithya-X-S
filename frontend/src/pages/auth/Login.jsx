import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Login = ({ adminOnly = false }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const result = await login(email, password);
    if (result.success) {
      if (result.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (adminOnly) {
        logout();
        toast.error('This page is only for administrator accounts');
      } else {
        navigate('/');
      }
    } else if (result.error === 'Please verify your email first') {
      navigate('/verify-otp', { state: { email } });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-8"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">{adminOnly ? 'Admin Login' : 'Welcome Back'}</h1>
          <p className="text-gray-400">{adminOnly ? 'Sign in to manage Nithya X&S' : 'Sign in to continue to Nithya X&S'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-glass pl-10"
                placeholder={adminOnly ? 'admin@xeroxshop.com' : 'student@example.com'}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-glass pl-10 pr-10"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              </div>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {adminOnly ? (
          <p className="text-center mt-6 text-gray-400">Student? <Link to="/login" className="text-purple-400 hover:text-purple-300 font-medium">Sign in here</Link></p>
        ) : (
          <p className="text-center mt-6 text-gray-400">Don't have an account? <Link to="/register" className="text-purple-400 hover:text-purple-300 font-medium">Sign up</Link><br /><Link to="/admin/login" className="text-sm text-purple-400 hover:text-purple-300">Administrator login</Link></p>
        )}
        <Link to="/explore" className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white">
          <FiArrowLeft /> Back
        </Link>
      </motion.div>
    </div>
  );
};

export default Login;
