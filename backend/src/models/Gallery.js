const mongoose = require('mongoose');

const GallerySchema = new mongoose.Schema({
  galleryId: {
    type: String,
    unique: true,
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
  },
  title: {
    type: String,
    required: true,
  },
  description: String,
  photos: [
    {
      url: String,
      caption: String,
      uploadedAt: Date,
    },
  ],
  category: {
    type: String,
    enum: ['before', 'during', 'after', 'showcase', 'documentation'],
    default: 'documentation',
  },
  isPublic: {
    type: Boolean,
    default: false,
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Generate unique gallery ID
GallerySchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('Gallery').countDocuments();
    this.galleryId = `GAL-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Gallery', GallerySchema);
