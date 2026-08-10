import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../common/Navbar';
import { FiPackage, FiClock, FiCheck, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const formatINR = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
const statusIcon = (status) => status === 'completed' ? <FiCheck className="text-green-400" /> : status === 'cancelled' ? <FiX className="text-red-400" /> : <FiClock className="text-yellow-400" />;

const Profile = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('/orders/my-orders').then((response) => setOrders(response.data.orders)).catch((error) => toast.error(error.response?.data?.message || 'Unable to load your orders')).finally(() => setLoading(false));
  }, []);

  return <div className="min-h-screen"><Navbar /><div className="pt-24 px-4 max-w-7xl mx-auto"><motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><div className="grid grid-cols-1 lg:grid-cols-3 gap-8"><div className="lg:col-span-1"><div className="glass-card p-6 text-center"><div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-4xl font-bold text-white mb-4">{user?.name?.[0]?.toUpperCase() || 'U'}</div><h2 className="text-2xl font-bold text-white">{user?.name}</h2><p className="text-gray-400">{user?.email}</p>{user?.phone && <p className="text-gray-400 text-sm mt-1">{user.phone}</p>}<div className="grid grid-cols-2 gap-4 mt-6"><div className="glass-card-dark p-3"><p className="text-gray-400 text-sm">Orders</p><p className="text-2xl font-bold text-white">{orders.length}</p></div><div className="glass-card-dark p-3"><p className="text-gray-400 text-sm">Completed</p><p className="text-2xl font-bold text-green-400">{orders.filter((order) => order.orderStatus === 'completed').length}</p></div></div></div></div><div className="lg:col-span-2"><div className="glass-card p-6"><div className="flex items-center justify-between mb-6"><h2 className="text-2xl font-bold text-white">Order History</h2><FiPackage className="text-2xl text-purple-400" /></div>{loading ? <p className="text-gray-400">Loading your orders…</p> : orders.length ? <div className="space-y-4">{orders.map((order) => <motion.div key={order._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card-dark p-4"><div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3"><div className="flex-1"><div className="flex items-center gap-3 mb-1"><span className="text-white font-semibold">#{order._id.slice(-6).toUpperCase()}</span><span className="text-xs px-2 py-1 rounded-full flex items-center gap-1 text-purple-300">{statusIcon(order.orderStatus)}{order.orderStatus}</span></div><p className="text-gray-400 text-sm capitalize">{order.orderType} · {order.items.map((item) => `${item.name} × ${item.quantity}`).join(', ')}</p><p className="text-gray-400 text-xs">Pickup: {new Date(order.pickupTime).toLocaleString('en-IN')}</p></div><div className="text-right"><p className="text-lg font-bold text-white">{formatINR(order.totalAmount)}</p><p className="text-xs text-gray-400 capitalize">Payment: {order.paymentStatus}</p></div></div></motion.div>)}</div> : <p className="text-gray-400 text-center py-8">No orders yet. Your print and stationery orders will appear here.</p>}</div></div></div></motion.div></div></div>;
};

export default Profile;
