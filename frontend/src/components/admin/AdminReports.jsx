import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../common/Navbar';
import { FiPackage, FiTrendingUp } from 'react-icons/fi';
import api from '../../utils/api';

const formatINR = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(amount || 0);

const AdminReports = () => {
  const [report, setReport] = useState({ salesData: [], topProducts: [] });
  const [period, setPeriod] = useState('monthly');
  const [loading, setLoading] = useState(true);
  useEffect(() => { setLoading(true); api.get(`/admin/reports/sales?period=${period}`).then((response) => setReport(response.data)).catch(() => setReport({ salesData: [], topProducts: [] })).finally(() => setLoading(false)); }, [period]);
  const summary = useMemo(() => report.salesData.reduce((result, row) => ({ revenue: result.revenue + row.totalRevenue, orders: result.orders + row.totalOrders }), { revenue: 0, orders: 0 }), [report]);
  const average = summary.orders ? summary.revenue / summary.orders : 0;

  return <div className="min-h-screen"><Navbar /><div className="pt-24 px-4 max-w-7xl mx-auto"><motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><div className="flex justify-between items-center mb-8"><div><h1 className="text-3xl font-bold gradient-text">Reports & Analytics</h1><p className="text-gray-400 mt-1">All values are in Indian Rupees (₹)</p></div><select value={period} onChange={(event) => setPeriod(event.target.value)} className="input-glass w-36"><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select></div><div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">{[{ label: 'Total Revenue', value: formatINR(summary.revenue), icon: FiTrendingUp }, { label: 'Average Order Value', value: formatINR(average), icon: FiTrendingUp }, { label: 'Paid Orders', value: summary.orders, icon: FiPackage }].map((stat) => <div key={stat.label} className="glass-card p-6"><stat.icon className="text-2xl text-purple-400 mb-3" /><p className="text-2xl font-bold text-white">{stat.value}</p><p className="text-sm text-gray-400">{stat.label}</p></div>)}</div><div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><div className="glass-card p-6"><h2 className="text-lg font-semibold text-white mb-4">Sales by Period</h2>{loading ? <p className="text-gray-400">Loading report…</p> : report.salesData.length ? <div className="space-y-3">{report.salesData.map((row) => <div key={row._id} className="flex justify-between glass-card-dark p-3"><span className="text-gray-300">{row._id}</span><span className="text-white">{row.totalOrders} orders · {formatINR(row.totalRevenue)}</span></div>)}</div> : <p className="text-gray-400">No paid orders in this period.</p>}</div><div className="glass-card p-6"><h2 className="text-lg font-semibold text-white mb-4">Top Products</h2>{report.topProducts.length ? <div className="space-y-3">{report.topProducts.map((product) => <div key={product._id} className="flex justify-between glass-card-dark p-3"><span className="text-white">{product._id}</span><span className="text-purple-300">{product.totalQuantity} sold · {formatINR(product.totalRevenue)}</span></div>)}</div> : <p className="text-gray-400">No product sales yet.</p>}</div></div></motion.div></div></div>;
};

export default AdminReports;
