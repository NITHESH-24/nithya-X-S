import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import PrivateRoute from './components/common/PrivateRoute';
import HomePage from './pages/HomePage';
import Explore from './pages/Explore';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import OtpVerification from './pages/auth/OtpVerification';
import PrintSection from './components/student/PrintSection';
import StationerySection from './components/student/StationerySection';
import Cart from './components/student/Cart';
import Checkout from './components/student/Checkout';
import Profile from './components/student/Profile';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminProducts from './components/admin/AdminProducts';
import AdminOrders from './components/admin/AdminOrders';
import AdminReports from './components/admin/AdminReports';

const Protected = ({ children, adminOnly = false }) => (
  <PrivateRoute adminOnly={adminOnly}>{children}</PrivateRoute>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin/login" element={<Login adminOnly />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-otp" element={<OtpVerification />} />
            <Route path="/print" element={<Protected><PrintSection /></Protected>} />
            <Route path="/stationery" element={<Protected><StationerySection /></Protected>} />
            <Route path="/cart" element={<Protected><Cart /></Protected>} />
            <Route path="/checkout" element={<Protected><Checkout /></Protected>} />
            <Route path="/profile" element={<Protected><Profile /></Protected>} />
            <Route path="/admin/dashboard" element={<Protected adminOnly><AdminDashboard /></Protected>} />
            <Route path="/admin/products" element={<Protected adminOnly><AdminProducts /></Protected>} />
            <Route path="/admin/orders" element={<Protected adminOnly><AdminOrders /></Protected>} />
            <Route path="/admin/reports" element={<Protected adminOnly><AdminReports /></Protected>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
