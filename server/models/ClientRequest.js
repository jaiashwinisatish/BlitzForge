// server/models/ClientRequest.js
const mongoose = require('mongoose');

const clientRequestSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    validate: {
      validator: function(v) {
        return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v);
      },
      message: 'Please enter a valid email'
    }
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  budget: {
    type: String,
    enum: ['< $1000', '$1000 - $5000', '$5000 - $10000', '$10000 - $50000', '> $50000'],
    required: true
  },
  projectRequirements: {
    type: String,
    required: [true, 'Project requirements are required'],
    maxlength: [2000, 'Requirements cannot exceed 2000 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'contacted', 'in-progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  messages: [
    {
      sender: {
        type: String,
        enum: ['client', 'admin', 'developer']
      },
      message: String,
      timestamp: {
        type: Date,
        default: Date.now
      },
      senderId: mongoose.Schema.Types.ObjectId
    }
  ],
  estimatedHours: Number,
  deadline: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date
});

clientRequestSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('ClientRequest', clientRequestSchema);