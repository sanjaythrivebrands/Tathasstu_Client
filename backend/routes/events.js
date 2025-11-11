const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Event = require('../models/Event');

// Get upcoming events for user
router.get('/upcoming', auth, async (req, res) => {
  try {
    const events = await Event.find({
      date: { $gte: new Date() },
      participants: req.userId,
    })
      .sort({ date: 1 })
      .limit(10);
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

