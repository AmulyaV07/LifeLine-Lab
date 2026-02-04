const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  code: {
    type: String,
    sparse: true,
    uppercase: true
  },
  description: {
    type: String
  },
  category: {
    type: String,
    required: true,
    enum: [
      'cbc', 'diabetes', 'lipid', 'liver', 'kidney', 'electrolytes',
      'infection', 'immunity', 'hormones', 'vitamins', 'cardiac',
      'coagulation', 'cancer', 'special', 'package'
    ]
  },
  price: {
    type: Number,
    required: false,
    default: 0
  },
  discountPrice: {
    type: Number
  },
  parameters: [{
    name: String,
    unit: String,
    normalRange: String
  }],
  sampleType: {
    type: String,
    default: 'Blood'
  },
  fastingRequired: {
    type: Boolean,
    default: false
  },
  reportTime: {
    type: String,
    default: '24-48 hours'
  },
  isPackage: {
    type: Boolean,
    default: false
  },
  testsIncluded: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Test'
  }],
  isPopular: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Test', testSchema);
