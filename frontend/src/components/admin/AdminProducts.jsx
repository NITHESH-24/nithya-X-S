import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../common/Navbar';
import { FiEdit, FiPlus, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const formatINR = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get('/products').then((response) => setProducts(response.data.products)).catch(() => toast.error('Unable to load products')).finally(() => setLoading(false)); }, []);
  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try { await api.delete(`/products/${id}`); setProducts((current) => current.filter((product) => product._id !== id)); toast.success('Product deleted successfully'); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to delete product'); }
  };
  return <div className="min-h-screen"><Navbar /><div className="pt-24 px-4 max-w-7xl mx-auto"><motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8"><div><h1 className="text-3xl font-bold gradient-text">Product Management</h1><p className="text-gray-400 mt-1">All prices are in Indian Rupees (₹)</p></div><button onClick={() => toast('Add products through the product API or the database seed script.')} className="btn-primary flex items-center gap-2"><FiPlus />Add Product</button></div><div className="glass-card overflow-hidden"><div className="overflow-x-auto"><table className="w-full"><thead className="border-b border-white/10"><tr>{['Name', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((label) => <th key={label} className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">{label}</th>)}</tr></thead><tbody className="divide-y divide-white/5">{loading ? <tr><td colSpan="6" className="p-6 text-center text-gray-400">Loading products…</td></tr> : products.length ? products.map((product) => <tr key={product._id} className="hover:bg-white/5"><td className="px-6 py-4 text-white font-medium">{product.name}</td><td className="px-6 py-4 text-gray-300 capitalize">{product.category}</td><td className="px-6 py-4 text-white font-semibold">{formatINR(product.price)}</td><td className="px-6 py-4 text-gray-300">{product.quantity}</td><td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs ${product.quantity > product.lowStockThreshold ? 'text-green-400 bg-green-400/10' : 'text-yellow-400 bg-yellow-400/10'}`}>{product.quantity > product.lowStockThreshold ? 'In Stock' : 'Low Stock'}</span></td><td className="px-6 py-4"><div className="flex gap-2"><button onClick={() => toast('Edit products through the product API.')} className="p-1 hover:bg-blue-500/20 rounded text-blue-400" title="Edit"><FiEdit /></button><button onClick={() => deleteProduct(product._id)} className="p-1 hover:bg-red-500/20 rounded text-red-400" title="Delete"><FiTrash2 /></button></div></td></tr>) : <tr><td colSpan="6" className="p-6 text-center text-gray-400">No products found.</td></tr>}</tbody></table></div></div></motion.div></div></div>;
};

export default AdminProducts;
