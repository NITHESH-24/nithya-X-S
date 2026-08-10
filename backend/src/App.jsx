import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './index.css';
import toast, { Toaster } from 'react-hot-toast';

// Navbar Component
const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/login');
    toast.success('Logged out');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-t-0 border-x-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold gradient-text">Xerox Shop</span>
          </Link>
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link to="/print" className="nav-link">Print</Link>
                <Link to="/stationery" className="nav-link">Stationery</Link>
                <Link to="/profile" className="nav-link">Profile</Link>
                <button onClick={handleLogout} className="nav-link text-red-400">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="btn-primary text-sm px-4 py-2">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

// Home Page
const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 flex items-center justify-center p-4">
        <div className="glass-card p-12 text-center max-w-2xl w-full">
          <h1 className="text-5xl font-bold gradient-text mb-4">
            Book Your Products Earlier
          </h1>
          <p className="text-gray-300 text-lg mb-8">
            Pre-book print jobs and stationery items from our campus store.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/print" className="btn-primary">
              Print Services
            </Link>
            <Link to="/stationery" className="btn-secondary">
              Stationery
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// Print Page
const PrintSection = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <div className="glass-card p-8">
          <h1 className="text-3xl font-bold gradient-text mb-4">Print Services</h1>
          <p className="text-gray-400">Upload documents and print them instantly.</p>
          <div className="mt-6 p-8 text-center border-2 border-dashed border-white/20 rounded-xl">
            <p className="text-gray-400">📄 Drag & drop files here or click to browse</p>
            <p className="text-sm text-gray-500 mt-2">Supports: PDF, DOC, DOCX, PNG, JPG</p>
          </div>
          <button className="btn-primary mt-4">Book My Order</button>
        </div>
      </div>
    </div>
  );
};

// Stationery Page
const StationerySection = () => {
  const products = [
    { id: 1, name: 'Premium Pen', price: 99, stock: 100 },
    { id: 2, name: 'A4 Paper (500 sheets)', price: 299, stock: 50 },
    { id: 3, name: 'Oxford Notebook', price: 199, stock: 40 },
    { id: 4, name: 'Pilot Gel Pen Pack', price: 249, stock: 25 },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold gradient-text mb-8">Stationery Store</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="glass-card p-6">
              <h3 className="text-white font-semibold">{product.name}</h3>
              <p className="text-purple-400 font-bold">₹{product.price}</p>
              <p className="text-gray-400 text-sm">{product.stock} in stock</p>
              <button className="btn-primary w-full mt-4 text-sm">Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Profile Page
const Profile = () => {
  const [orders] = useState([
    { id: 'ORD001', date: '2024-01-15', total: 450, status: 'Completed' },
    { id: 'ORD002', date: '2024-01-14', total: 299, status: 'Processing' },
  ]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <div className="glass-card p-8">
          <h1 className="text-3xl font-bold gradient-text mb-4">My Profile</h1>
          <p className="text-gray-400">Welcome back!</p>
          <div className="mt-6 space-y-4">
            <h2 className="text-xl font-semibold text-white">Order History</h2>
            {orders.map((order) => (
              <div key={order.id} className="glass-card-dark p-4 flex justify-between">
                <div>
                  <p className="text-white">{order.id}</p>
                  <p className="text-gray-400 text-sm">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">₹{order.total}</p>
                  <p className="text-green-400 text-sm">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Login Page
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success('Login successful! 🎉');
        localStorage.setItem('token', data.token);
        navigate('/');
      } else {
        toast.error(data.message || 'Login failed');
      }
    } catch (error) {
      toast.error('Network error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-8 max-w-md w-full">
        <Toaster position="top-right" />
        <h1 className="text-3xl font-bold gradient-text text-center mb-2">Welcome Back</h1>
        <p className="text-gray-400 text-center mb-8">Sign in to continue</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="email" 
            placeholder="Email" 
            className="input-glass"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="input-glass"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Loading...' : 'Sign In'}
          </button>
        </form>
        <p className="text-center mt-4 text-gray-400">
          Don't have an account? <Link to="/register" className="text-purple-400">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

// Register Page
const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success('Registration successful!');
        localStorage.setItem('verifyEmail', formData.email);
        navigate('/verify-otp');
      } else {
        toast.error(data.message || 'Registration failed');
      }
    } catch (error) {
      toast.error('Network error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-8 max-w-md w-full">
        <Toaster position="top-right" />
        <h1 className="text-3xl font-bold gradient-text text-center mb-2">Create Account</h1>
        <p className="text-gray-400 text-center mb-8">Join Xerox Shop today</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" 
            name="name"
            placeholder="Full Name" 
            className="input-glass"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input 
            type="email" 
            name="email"
            placeholder="Email" 
            className="input-glass"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input 
            type="tel" 
            name="phone"
            placeholder="Phone Number" 
            className="input-glass"
            value={formData.phone}
            onChange={handleChange}
          />
          <input 
            type="password" 
            name="password"
            placeholder="Password" 
            className="input-glass"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input 
            type="password" 
            name="confirmPassword"
            placeholder="Confirm Password" 
            className="input-glass"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        <p className="text-center mt-4 text-gray-400">
          Already have an account? <Link to="/login" className="text-purple-400">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

// OTP Verification
const OTPVerification = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const email = localStorage.getItem('verifyEmail') || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success('Email verified! 🎉');
        localStorage.setItem('token', data.token);
        localStorage.removeItem('verifyEmail');
        navigate('/');
      } else {
        toast.error(data.message || 'Invalid OTP');
      }
    } catch (error) {
      toast.error('Network error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-8 max-w-md w-full">
        <Toaster position="top-right" />
        <h1 className="text-3xl font-bold gradient-text text-center mb-2">Verify Email</h1>
        <p className="text-gray-400 text-center mb-8">Enter OTP sent to {email}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Enter OTP"
            className="input-glass text-center text-2xl tracking-widest"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            maxLength="6"
            required
          />
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
      </div>
    </div>
  );
};

// Main App
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<OTPVerification />} />
        <Route path="/print" element={<PrintSection />} />
        <Route path="/stationery" element={<StationerySection />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;
