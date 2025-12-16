const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  prices: {
    type: Number,
    required: true
  },
  taste: {
    type: String,
    enum: ['sweet', 'sour', 'spicy'],
    required: true
  },
  is_drink: {
    type: Boolean,
    default: false
  },
  ingredients: {
    type: [String],
    default: []
  },
  num_sales: {
    type: Number,
    default: 0
  }
});

// ✅ MODEL CREATE
const MenuItem = mongoose.model('MenuItem', menuItemSchema);

// ✅ EXPORT MODEL
module.exports = MenuItem;
