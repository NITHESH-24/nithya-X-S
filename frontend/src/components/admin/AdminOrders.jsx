import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../common/Navbar';
import { FiCheck, FiClock, FiSearch, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const formatINR = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
const nextStatus = { pending: 'processing', processing: 'ready', ready: 'completed' };

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try { const response = await api.get('/orders/admin/all'); setOrders(response.data.orders); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to load orders'); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadOrders(); }, []);

  const updateStatus = async (order, status) => {
    try {
      await api.put(`/orders/${order._id}/status`, { status });
      setOrders((current) => current.map((item) => item._id === order._id ? { ...item, orderStatus: status } : item));
      toast.success(`Order marked ${status}`);
    } catch (error) { toast.error(error.response?.data?.message || 'Unable to update order'); }
  };
  const filtered = useMemo(() => orders.filter((order) => `${order._id} ${order.user?.name || ''} ${order.user?.email || ''}`.toLowerCase().includes(search.toLowerCase())), [orders, search]);

  return <div className="min-h-screen"><Navbar /><div className="pt-24 px-4 max-w-7xl mx-auto"><motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8"><div><h1 className="text-3xl font-bold gradient-text">Order Management</h1><p className="text-gray-400 mt-1">Manage all customer orders</p></div><div className="relative w-full md:w-64"><FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search orders..." className="input-glass pl-10" /></div></div><div className="glass-card overflow-hidden"><div className="overflow-x-auto"><table className="w-full"><thead className="border-b border-white/10"><tr>{['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Actions'].map((label) => <th key={label} className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">{label}</th>)}</tr></thead><tbody className="divide-y divide-white/5">{loading ? <tr><td colSpan="6" className="p-6 text-center text-gray-400">Loading orders…</td></tr> : filtered.length ? filtered.map((order) => <tr key={order._id} className="hover:bg-white/5"><td className="px-6 py-4 text-white">#{order._id.slice(-6).toUpperCase()}</td><td className="px-6 py-4 text-gray-300">{order.user?.name || 'Customer'}<br /><span className="text-xs">{order.user?.email}</span></td><td className="px-6 py-4 text-gray-300">{order.items.reduce((total, item) => total + item.quantity, 0)}</td><td className="px-6 py-4 text-white font-semibold">{formatINR(order.totalAmount)}</td><td className="px-6 py-4 text-purple-300 capitalize">{order.orderStatus}</td><td className="px-6 py-4"><div className="flex gap-2">{nextStatus[order.orderStatus] && <button onClick={() => updateStatus(order, nextStatus[order.orderStatus])} className="p-2 rounded text-green-400 hover:bg-green-500/20" title={`Mark ${nextStatus[order.orderStatus]}`}>{order.orderStatus === 'pending' ? <FiClock /> : <FiCheck />}</button>}<button onClick={() => updateStatus(order, 'cancelled')} className="p-2 rounded text-red-400 hover:bg-red-500/20" title="Cancel order"><FiX /></button></div></td></tr>) : <tr><td colSpan="6" className="p-6 text-center text-gray-400">No orders found.</td></tr>}</tbody></table></div></div></motion.div></div></div>;
};

export default AdminOrders;
