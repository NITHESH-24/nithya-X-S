const Order = require('../models/Order');
const Product = require('../models/Product');
const { sendOrderConfirmation } = require('../utils/emailService');

// @desc    Create new order
// @route   POST /api/orders/create
// @access  Private
const createOrder = async (req, res) => {
  try {
    const { 
      orderType, 
      items, 
      totalAmount, 
      paymentMethod, 
      pickupTime,
      specialInstructions 
    } = req.body;

    // Validate pickup time (minimum 1 hour from now)
    const minPickupTime = new Date(Date.now() + 60 * 60 * 1000);
    const selectedTime = new Date(pickupTime);
    
    if (selectedTime < minPickupTime) {
      return res.status(400).json({
        success: false,
        message: 'Pickup time must be at least 1 hour from now'
      });
    }

    // Check if time slot is available
    const slotStart = new Date(selectedTime);
    slotStart.setMinutes(0, 0, 0);
    const slotEnd = new Date(slotStart);
    slotEnd.setMinutes(59, 59, 999);

    const existingOrders = await Order.find({
      pickupTime: {
        $gte: slotStart,
        $lt: slotEnd
      },
      orderStatus: { $nin: ['completed', 'cancelled'] }
    });

    if (existingOrders.length >= 10) { // Max 10 orders per hour
      return res.status(400).json({
        success: false,
        message: 'This time slot is fully booked. Please choose another time.'
      });
    }

    const hasTrackedStationeryProducts = orderType === 'stationery' && items.every((item) =>
      item.productId && /^[a-f\d]{24}$/i.test(String(item.productId))
    );

    // Temporary sample orders may use the frontend fallback catalogue, which has
    // no database IDs. Real checkout orders always validate and reserve stock.
    if (orderType === 'stationery' && (!hasTrackedStationeryProducts && paymentMethod !== 'sample')) {
      return res.status(400).json({
        success: false,
        message: 'Stationery catalogue is unavailable. Please refresh and try again.'
      });
    }

    // For tracked stationery orders, check stock.
    if (hasTrackedStationeryProducts) {
      for (const item of items) {
        const product = await Product.findById(item.productId);
        if (!product) {
          return res.status(404).json({
            success: false,
            message: `Product ${item.name} not found`
          });
        }
        if (product.quantity < item.quantity) {
          return res.status(400).json({
            success: false,
            message: `Insufficient stock for ${product.name}. Available: ${product.quantity}`
          });
        }
      }
    }

    const order = await Order.create({
      user: req.user.id,
      orderType,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'sample' ? 'paid' : 'pending',
      pickupTime: selectedTime,
      specialInstructions,
      orderStatus: 'pending'
    });

    // If stationery order, reduce stock
    if (hasTrackedStationeryProducts) {
      for (const item of items) {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { quantity: -item.quantity }
        });
      }
    }

    // Send confirmation email
    await sendOrderConfirmation(req.user.email, req.user.name, order);

    // Populate order details
    const populatedOrder = await Order.findById(order._id)
      .populate('user', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order: populatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .populate('items.productId', 'name images');
    
    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('items.productId', 'name images price brand');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    order.orderStatus = status;
    if (adminNotes) {
      order.adminNotes = adminNotes;
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order status updated',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Cancel order (Student)
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this order'
      });
    }

    if (order.orderStatus === 'completed' || order.orderStatus === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel completed or already cancelled order'
      });
    }

    // Restore stock for stationery orders
    if (order.orderType === 'stationery') {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { quantity: item.quantity }
        });
      }
    }

    order.orderStatus = 'cancelled';
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders/admin/all
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  try {
    const { status, type, date, page = 1, limit = 20 } = req.query;
    
    let query = {};
    
    if (status) query.orderStatus = status;
    if (type) query.orderType = type;
    
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.createdAt = { $gte: startDate, $lte: endDate };
    }

    const orders = await Order.find(query)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      orders,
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

// @desc    Get order statistics (Admin)
// @route   GET /api/orders/admin/stats
// @access  Private/Admin
const getOrderStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ orderStatus: 'pending' });
    const processingOrders = await Order.countDocuments({ orderStatus: 'processing' });
    const readyOrders = await Order.countDocuments({ orderStatus: 'ready' });
    const completedOrders = await Order.countDocuments({ orderStatus: 'completed' });
    const cancelledOrders = await Order.countDocuments({ orderStatus: 'cancelled' });

    // Revenue calculations
    const paidOrders = await Order.aggregate([
      { $match: { paymentStatus: 'paid', orderStatus: { $ne: 'cancelled' } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayOrders = await Order.aggregate([
      { $match: { 
        createdAt: { $gte: today },
        paymentStatus: 'paid',
        orderStatus: { $ne: 'cancelled' }
      }},
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    // Orders by type
    const printOrders = await Order.countDocuments({ orderType: 'print' });
    const stationeryOrders = await Order.countDocuments({ orderType: 'stationery' });

    res.status(200).json({
      success: true,
      stats: {
        totalOrders,
        pendingOrders,
        processingOrders,
        readyOrders,
        completedOrders,
        cancelledOrders,
        printOrders,
        stationeryOrders,
        totalRevenue: paidOrders[0]?.total || 0,
        todayRevenue: todayOrders[0]?.total || 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrder,
  updateOrderStatus,
  cancelOrder,
  getAllOrders,
  getOrderStats
};
