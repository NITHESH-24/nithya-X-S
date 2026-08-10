import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLogIn, FiUserPlus } from 'react-icons/fi';
import Navbar from '../components/common/Navbar';

const Explore = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="min-h-screen flex items-center justify-center px-4 pt-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 sm:p-8 max-w-lg w-full text-center">
        <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-3">Welcome to Nithya X&amp;S</h1>
        <p className="text-gray-300 mb-8">Create an account to start ordering, or sign in to continue.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Link to="/register" className="btn-primary py-4"><FiUserPlus className="inline mr-2" />Register</Link>
          <Link to="/login" className="btn-secondary py-4"><FiLogIn className="inline mr-2" />Login</Link>
        </div>
      </motion.div>
    </main>
  </div>
);

export default Explore;
