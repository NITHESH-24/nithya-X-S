const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getUsers,
  getSalesReport
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/dashboard', protect, adminOnly, getDashboard);
router.get('/users', protect, adminOnly, getUsers);
router.get('/reports/sales', protect, adminOnly, getSalesReport);

module.exports = router;