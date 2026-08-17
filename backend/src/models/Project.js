const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  projectId: {
    type: String,
    unique: true,
  },
  enquiryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Enquiry',
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  projectName: {
    type: String,
    required: true,
  },
  description: String,
  fenceType: {
    type: String,
    enum: [
      'chain-link',
      'agricultural',
      'boundary',
      'security',
      'wooden',
      'vinyl',
      'metal',
    ],
  },
  location: {
    address: String,
    city: String,
    state: String,
    zipCode: String,
    latitude: Number,
    longitude: Number,
  },
  projectDetails: {
    perimeter: Number,
    height: Number,
    area: Number,
  },
  status: {
    type: String,
    enum: [
      'enquiry-submitted',
      'site-inspection-scheduled',
      'inspection-completed',
      'quotation-generated',
      'customer-approval',
      'installation-in-progress',
      'installation-completed',
      'project-closed',
    ],
    default: 'enquiry-submitted',
  },
  timeline: [
    {
      stage: String,
      status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
      },
      completedDate: Date,
      notes: String,
    },
  ],
  quotation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quotation',
  },
  siteInspection: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SiteInspection',
  },
  projectPhotos: [String],
  startDate: Date,
  estimatedEndDate: Date,
  actualEndDate: Date,
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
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

// Generate unique project ID
ProjectSchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('Project').countDocuments();
    this.projectId = `PRJ-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Project', ProjectSchema);
