const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Course = require('../models/Course');
const Order = require('../models/Order');

// Get all courses
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};
    
    if (category && category !== 'All Courses') {
      query.category = category;
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    
    const courses = await Course.find(query).sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get course by ID
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user's purchased courses
router.get('/my-courses/list', auth, async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.userId,
      status: 'completed',
    }).populate('items.courseId');
    
    const courseIds = new Set();
    orders.forEach(order => {
      order.items.forEach(item => {
        if (item.courseId) {
          courseIds.add(item.courseId._id.toString());
        }
      });
    });
    
    const courses = await Course.find({ _id: { $in: Array.from(courseIds) } });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

