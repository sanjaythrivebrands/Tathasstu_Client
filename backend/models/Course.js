const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  category: { 
    type: String, 
    enum: ['Tarot', 'Astrology', 'Numerology', 'Others'],
    required: true 
  },
  image: { type: String },
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  duration: { type: String },
  boughtCount: { type: Number, default: 0 },
  instructor: { type: String },
  modules: [{
    title: String,
    description: String,
    videoUrl: String,
    duration: String,
  }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Course', courseSchema);

