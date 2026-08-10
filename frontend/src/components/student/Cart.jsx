import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../common/Navbar';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cartItems, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Shopping Cart</h1>
              <p className="text-gray-400 mt-1">{cartItems.length} items in your cart</p>
            </div>
            <Link to="/stationery" className="text-purple-400 hover:text-purple-300 flex items-center gap-2">
              <FiArrowLeft />
              Continue Shopping
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <FiShoppingBag className="text-6xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Your cart is empty</h3>
              <p className="text-gray-400 mb-6">Browse our stationery store to add items</p>
              <Link to="/stationery" className="btn-primary inline-block">
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-8">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-4 flex flex-col sm:flex-row items-center gap-4"
                  >
                    <img 
                      src={item.image || 'https://via.placeholder.com/80'} 
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <h3 className="text-white font-medium">{item.name}</h3>
                      <p className="text-purple-400 font-bold">₹{item.price}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white"
                      >
                        <FiMinus />
                      </button>
                      <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white"
                      >
                        <FiPlus />
                      </button>
                    </div>

                    <div className="text-right min-w-[80px]">
                      <p className="text-white font-bold">₹{item.price * item.quantity}</p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 hover:bg-red-500/20 rounded-lg text-red-400 hover:text-red-300 transition-all"
                    >
                      <FiTrash2 />
                    </button>
                  </motion.div>
                ))}
              </div>

              <div className="glass-card p-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex-1">
                    <button
                      onClick={clearCart}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Clear Cart
                    </button>
                  </div>
                  
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-400">Total:</span>
                      <span className="text-2xl font-bold gradient-text">
                        ₹{cartTotal.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">Including taxes & charges</p>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="btn-primary px-8 py-3 text-lg"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Cart;
