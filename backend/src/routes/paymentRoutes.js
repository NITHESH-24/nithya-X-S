const express = require('express');
const router = express.Router();
const {
  createPaymentOrder,
  verifyPayment,
  getPaymentConfig,
  getPaymentStatus
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

router.post('/create-order', protect, createPaymentOrder);
router.post('/verify', protect, verifyPayment);
router.get('/config', protect, getPaymentConfig);
router.get('/status/:orderId', protect, getPaymentStatus);

module.exports = router;
