const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');

// Get user orders
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId })
      .populate('items.courseId')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get order by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      userId: req.userId,
    }).populate('items.courseId');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create order
router.post('/', auth, async (req, res) => {
  try {
    const { items, paymentMethod, transactionId } = req.body;
    
    let totalAmount = 0;
    const orderItems = items.map(item => {
      const itemTotal = item.price * (item.quantity || 1);
      totalAmount += itemTotal;
      return {
        courseId: item.courseId,
        courseName: item.courseName,
        price: item.price,
        quantity: item.quantity || 1,
      };
    });
    
    const order = new Order({
      userId: req.userId,
      items: orderItems,
      totalAmount,
      paymentMethod,
      transactionId,
      status: 'completed',
    });
    
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get order statistics
router.get('/stats/summary', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId });
    
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const completedOrders = orders.filter(o => o.status === 'completed').length;
    
    res.json({
      totalOrders,
      pendingOrders,
      completedOrders,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

