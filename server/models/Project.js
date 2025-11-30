// server/models/Project.js
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  detailedDescription: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: [
      'Web Application',
      'Mobile App',
      'Desktop Application',
      'API/Library',
      'Game',
      'DevOps Tool',
      'AI/ML Project',
      'Blockchain'
    ]
  },
  price: {
    type: Number,
    required: [true, 'Project price is required'],
    min: [0, 'Price cannot be negative']
  },
  discount: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  images: [
    {
      url: String,
      alt: String
    }
  ],
  techStack: [
    {
      name: String,
      icon: String
    }
  ],
  features: [
    {
      title: String,
      description: String
    }
  ],
  demoUrl: String,
  downloadLink: String,
  sourceCodeIncluded: {
    type: Boolean,
    default: false
  },
  documentation: String,
  version: {
    type: String,
    default: '1.0.0'
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  salesCount: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviewsCount: {
    type: Number,
    default: 0
  },
  developer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date
});

// Update timestamp before saving
projectSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Generate slug from title
projectSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);