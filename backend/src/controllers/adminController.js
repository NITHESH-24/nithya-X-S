const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Get dashboard data
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboard = async (req, res) => {
  try {
    // User statistics
    const totalUsers = await User.countDocuments();
    const verifiedUsers = await User.countDocuments({ isVerified: true });
    const newUsersToday = await User.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    });

    // Order statistics
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ orderStatus: 'pending' });
    const completedOrders = await Order.countDocuments({ orderStatus: 'completed' });

    // Revenue
    const revenue = await Order.aggregate([
      { $match: { paymentStatus: 'paid', orderStatus: { $ne: 'cancelled' } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    // Today's revenue
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayRevenue = await Order.aggregate([
      { 
        $match: { 
          createdAt: { $gte: today },
          paymentStatus: 'paid',
          orderStatus: { $ne: 'cancelled' }
        }
      },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    // Low stock products
    const lowStockProducts = await Product.find({
      $expr: {
        $lte: ['$quantity', '$lowStockThreshold']
      }
    });

    // Recent orders
    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      dashboard: {
        users: {
          total: totalUsers,
          verified: verifiedUsers,
          newToday: newUsersToday
        },
        orders: {
          total: totalOrders,
          pending: pendingOrders,
          completed: completedOrders
        },
        revenue: {
          total: revenue[0]?.total || 0,
          today: todayRevenue[0]?.total || 0
        },
        lowStockProducts: lowStockProducts.length,
        recentOrders
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all users (Admin)
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    
    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const users = await User.find(query)
      .select('-password -otp')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get sales report (Admin)
// @route   GET /api/admin/reports/sales
// @access  Private/Admin
const getSalesReport = async (req, res) => {
  try {
    const { period = 'monthly' } = req.query;
    
    let dateFormat;
    let groupBy;
    
    switch(period) {
      case 'daily':
        dateFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
        groupBy = '$day';
        break;
      case 'weekly':
        dateFormat = { $week: '$createdAt' };
        groupBy = '$week';
        break;
      case 'yearly':
        dateFormat = { $dateToString: { format: '%Y', date: '$createdAt' } };
        groupBy = '$year';
        break;
      default: // monthly
        dateFormat = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
        groupBy = '$month';
    }

    const salesData = await Order.aggregate([
      { 
        $match: { 
          paymentStatus: 'paid',
          orderStatus: { $ne: 'cancelled' }
        }
      },
      {
        $group: {
          _id: dateFormat,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$totalAmount' },
          avgOrderValue: { $avg: '$totalAmount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Top selling products
    const topProducts = await Order.aggregate([
      { $match: { orderStatus: { $ne: 'cancelled' } } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.name',
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
        }
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 10 }
    ]);

    res.status(200).json({
      success: true,
      salesData,
      topProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getDashboard,
  getUsers,
  getSalesReport
};