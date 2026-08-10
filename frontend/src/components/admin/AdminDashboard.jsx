import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/common/Navbar';
import { FiUsers, FiPackage, FiShoppingBag, FiTrendingUp, FiClock } from 'react-icons/fi';
import api from '../../utils/api';

const formatINR = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(amount || 0);

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard').then((response) => setDashboard(response.data.dashboard)).catch(() => setDashboard(null));
  }, []);

  const stats = dashboard ? [
    { icon: FiPackage, label: 'Total Orders', value: dashboard.orders.total, color: 'from-blue-500 to-cyan-500' },
    { icon: FiTrendingUp, label: 'Revenue', value: formatINR(dashboard.revenue.total), color: 'from-green-500 to-emerald-500' },
    { icon: FiShoppingBag, label: 'Low-stock Products', value: dashboard.lowStockProducts, color: 'from-purple-500 to-pink-500' },
    { icon: FiUsers, label: 'Users', value: dashboard.users.total, color: 'from-orange-500 to-red-500' }
  ] : [];

  return <div className="min-h-screen"><Navbar /><div className="pt-24 px-4 max-w-7xl mx-auto"><motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
    <div className="flex justify-between items-center mb-8"><div><h1 className="text-3xl font-bold gradient-text">Admin Dashboard</h1><p className="text-gray-400 mt-1">Welcome back, {user?.name || 'Admin'}!</p></div><div className="glass-card-dark px-4 py-2"><span className="text-yellow-400">⚡ {dashboard?.orders.pending ?? 0} pending orders</span></div></div>
    {!dashboard ? <div className="glass-card p-6 text-gray-300">Loading dashboard data…</div> : <><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">{stats.map((stat) => <div key={stat.label} className="glass-card p-6"><div className="flex items-center justify-between"><div><p className="text-gray-400 text-sm">{stat.label}</p><p className="text-2xl font-bold text-white mt-1">{stat.value}</p></div><div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} p-2 flex items-center justify-center`}><stat.icon className="text-white text-xl" /></div></div></div>)}</div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><div className="glass-card p-6"><h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><FiClock className="text-purple-400" />Recent Orders</h2><div className="space-y-3">{dashboard.recentOrders.length ? dashboard.recentOrders.slice(0, 5).map((order) => <div key={order._id} className="glass-card-dark p-3 flex justify-between items-center"><div><p className="text-white text-sm">#{order._id.slice(-6).toUpperCase()} — {order.user?.name || 'Customer'}</p><p className="text-gray-400 text-xs">{new Date(order.createdAt).toLocaleString('en-IN')}</p></div><span className="text-purple-300 text-sm">{formatINR(order.totalAmount)}</span></div>) : <p className="text-gray-400">No orders yet.</p>}</div></div><div className="glass-card p-6"><h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2><div className="space-y-3"><button onClick={() => navigate('/admin/orders')} className="btn-primary w-full text-sm py-3">View All Orders</button><button onClick={() => navigate('/admin/products')} className="btn-secondary w-full text-sm py-3">Manage Products</button><button onClick={() => navigate('/admin/reports')} className="btn-secondary w-full text-sm py-3">View Reports</button></div></div></div></>}
  </motion.div></div></div>;
};

export default AdminDashboard;
