import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCreditCard, FiCheck, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const PaymentGateway = ({ amount, onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handlePayment = () => {
    setLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      toast.success('Payment successful! 🎉');
      if (onSuccess) onSuccess();
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-8 max-w-md w-full mx-auto"
    >
      <div className="text-center mb-6">
        <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
          <FiCreditCard className="text-white text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-white">Payment Details</h2>
        <p className="text-gray-400 mt-1">Amount: <span className="text-white font-bold">₹{amount}</span></p>
      </div>

      <div className="space-y-4">
        {/* Payment Methods */}
        <div className="space-y-2">
          <label className="flex items-center space-x-3 p-3 glass-card-dark rounded-xl cursor-pointer hover:border-purple-400 transition-all">
            <input
              type="radio"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="text-purple-500"
            />
            <span className="text-white">Credit/Debit Card</span>
          </label>
          <label className="flex items-center space-x-3 p-3 glass-card-dark rounded-xl cursor-pointer hover:border-purple-400 transition-all">
            <input
              type="radio"
              value="upi"
              checked={paymentMethod === 'upi'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="text-purple-500"
            />
            <span className="text-white">UPI (Google Pay, PhonePe, etc.)</span>
          </label>
          <label className="flex items-center space-x-3 p-3 glass-card-dark rounded-xl cursor-pointer hover:border-purple-400 transition-all">
            <input
              type="radio"
              value="netbanking"
              checked={paymentMethod === 'netbanking'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="text-purple-500"
            />
            <span className="text-white">Net Banking</span>
          </label>
        </div>

        {/* Card Details (simplified) */}
        {paymentMethod === 'card' && (
          <div className="space-y-3 mt-4">
            <input
              type="text"
              placeholder="Card Number"
              className="input-glass"
              disabled={loading}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                className="input-glass"
                disabled={loading}
              />
              <input
                type="text"
                placeholder="CVV"
                className="input-glass"
                disabled={loading}
              />
            </div>
          </div>
        )}

        {paymentMethod === 'upi' && (
          <input
            type="text"
            placeholder="Enter UPI ID (e.g., name@upi)"
            className="input-glass mt-4"
            disabled={loading}
          />
        )}

        <div className="flex gap-3 mt-6">
          <button 
            className="btn-primary flex-1" 
            onClick={handlePayment} 
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Processing...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <FiCheck className="mr-2" />
                Pay ₹{amount}
              </span>
            )}
          </button>
          <button 
            className="btn-secondary px-6" 
            onClick={onCancel}
            disabled={loading}
          >
            <FiX />
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center mt-4">
          🔒 Your payment is secure and encrypted
        </p>
      </div>
    </motion.div>
  );
};

export default PaymentGateway;
