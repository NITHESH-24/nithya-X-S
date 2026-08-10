import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../common/Navbar';
import { FiCheck, FiClock, FiCreditCard } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const isDatabaseId = (value) => /^[a-f\d]{24}$/i.test(value || '');
const inr = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value || 0);

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('sample');
  const [pickupTime, setPickupTime] = useState('');
  const [formData, setFormData] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', instructions: '' });
  const [timeSlots] = useState(() => Array.from({ length: 8 }, (_, index) => {
    const date = new Date(Date.now() + 65 * 60 * 1000 + index * 60 * 60 * 1000);
    return { value: date.toISOString(), label: date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) };
  }));
  const groups = cartItems.reduce((result, item) => {
    const type = item.type || 'stationery';
    result[type] = [...(result[type] || []), item];
    return result;
  }, {});
  const totalAmount = Number((cartTotal * 1.18).toFixed(2));

  const submit = async (event) => {
    event.preventDefault();
    if (!pickupTime) return toast.error('Please select a pickup time');
    if (!cartItems.length) return toast.error('Your cart is empty');
    if (paymentMethod !== 'sample' && groups.stationery?.some((item) => !isDatabaseId(item.productId || item.id))) {
      return toast.error('Stationery catalogue is still loading. Refresh and try again.');
    }
    setLoading(true);
    try {
      let count = 0;
      for (const [orderType, items] of Object.entries(groups)) {
        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        await api.post('/orders/create', {
          orderType,
          items: items.map((item) => ({
            ...(orderType === 'stationery' && isDatabaseId(item.productId || item.id) && { productId: item.productId || item.id }),
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            ...(orderType === 'print' && { specifications: item.specifications })
          })),
          totalAmount: Number((subtotal * 1.18).toFixed(2)),
          paymentMethod,
          pickupTime,
          specialInstructions: formData.instructions
        });
        count += 1;
      }
      toast.success(`${count} order${count > 1 ? 's' : ''} placed successfully!`);
      clearCart();
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to place your order');
    } finally { setLoading(false); }
  };

  return <div className="min-h-screen"><Navbar /><main className="pt-24 px-4 max-w-7xl mx-auto"><motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><h1 className="text-3xl font-bold gradient-text mb-8">Checkout</h1><div className="grid grid-cols-1 lg:grid-cols-3 gap-8"><form onSubmit={submit} className="lg:col-span-2 space-y-6"><section className="glass-card p-6"><h2 className="text-xl font-semibold text-white mb-4">Personal Details</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{['name', 'email', 'phone'].map((field) => <input key={field} type={field === 'email' ? 'email' : 'text'} value={formData[field]} onChange={(event) => setFormData({ ...formData, [field]: event.target.value })} placeholder={field === 'name' ? 'Full name' : field} className="input-glass" required />)}</div></section><section className="glass-card p-6"><h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2"><FiClock /> Pickup Schedule</h2><select value={pickupTime} onChange={(event) => setPickupTime(event.target.value)} className="input-glass" required><option value="">Choose a time slot</option>{timeSlots.map((slot) => <option key={slot.value} value={slot.value}>{slot.label}</option>)}</select><textarea value={formData.instructions} onChange={(event) => setFormData({ ...formData, instructions: event.target.value })} className="input-glass mt-4" rows="3" placeholder="Any special requests..." /></section><section className="glass-card p-6"><h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2"><FiCreditCard /> Payment Method</h2>{[['sample', 'Sample Payment — temporary demo, marks orders paid'], ['cash', 'Cash on Pickup']].map(([value, label]) => <label key={value} className="flex items-center gap-3 p-3 glass-card-dark rounded-xl cursor-pointer"><input type="radio" value={value} checked={paymentMethod === value} onChange={(event) => setPaymentMethod(event.target.value)} /><span className="text-white">{label}</span></label>)}</section><button disabled={loading} className="btn-primary w-full text-lg py-4">{loading ? 'Placing orders…' : <span className="flex justify-center items-center"><FiCheck className="mr-2" />Place order — {inr(totalAmount)}</span>}</button></form><aside className="glass-card p-6 h-fit"><h2 className="text-xl font-semibold text-white mb-4">Order Summary</h2><div className="space-y-3">{cartItems.map((item) => <div key={item.id} className="flex justify-between text-sm"><span className="text-gray-300">{item.name} × {item.quantity}</span><span className="text-white">{inr(item.price * item.quantity)}</span></div>)}</div><div className="border-t border-white/10 my-4 pt-4 space-y-2"><div className="flex justify-between"><span className="text-gray-400">Subtotal</span><span className="text-white">{inr(cartTotal)}</span></div><div className="flex justify-between"><span className="text-gray-400">Tax (18%)</span><span className="text-white">{inr(cartTotal * 0.18)}</span></div><div className="flex justify-between text-lg font-bold"><span>Total</span><span className="gradient-text">{inr(totalAmount)}</span></div></div>{Object.keys(groups).length > 1 && <p className="text-xs text-purple-300">Your cart will create one print order and one stationery order.</p>}</aside></div></motion.div></main></div>;
};

export default Checkout;
