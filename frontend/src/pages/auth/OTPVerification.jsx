import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiCheck } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const OTPVerification = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const { verifyOTP } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      navigate('/register');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [email, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    const result = await verifyOTP(email, otp);
    if (result.success) {
      navigate(result.user?.role === 'admin' ? '/admin/dashboard' : '/', { replace: true });
    }
    setLoading(false);
  };

  const handleResendOTP = async () => {
    try {
      // Implement resend OTP logic
      toast.success('OTP resent successfully!');
      setTimeLeft(300);
    } catch {
      toast.error('Failed to resend OTP');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-8"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
            <FiMail className="text-white text-3xl" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Verify Your Email</h1>
          <p className="text-gray-400">
            We've sent a 6-digit OTP to <br />
            <span className="text-white font-medium">{email}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Enter OTP
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="input-glass text-center text-2xl tracking-widest"
              placeholder="0 0 0 0 0 0"
              maxLength={6}
              required
            />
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
              <span className="flex items-center justify-center">
                <FiCheck className="mr-2" />
                Verify Email
              </span>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          {timeLeft > 0 ? (
            <p className="text-gray-400">
              Resend OTP in <span className="text-purple-400 font-medium">{formatTime(timeLeft)}</span>
            </p>
          ) : (
            <button
              onClick={handleResendOTP}
              className="text-purple-400 hover:text-purple-300 font-medium"
            >
              Resend OTP 
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default OTPVerification;
