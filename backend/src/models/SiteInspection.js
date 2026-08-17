const mongoose = require('mongoose');

const SiteInspectionSchema = new mongoose.Schema({
  inspectionId: {
    type: String,
    unique: true,
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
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
  inspectionDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['scheduled', 'in-progress', 'completed', 'cancelled', 'rescheduled'],
    default: 'scheduled',
  },
  location: {
    address: String,
    city: String,
    latitude: Number,
    longitude: Number,
  },
  inspectionBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  measurements: {
    perimeter: Number,
    height: Number,
    area: Number,
    unit: {
      type: String,
      enum: ['feet', 'meters'],
    },
  },
  inspectionNotes: String,
  observations: String,
  recommendations: String,
  inspectionPhotos: [String],
  documentationPhotos: [String],
  groundCondition: {
    type: String,
    enum: ['flat', 'uneven', 'sloped', 'rocky', 'sandy', 'clay'],
  },
  accessCondition: String,
  obstructions: [String],
  estimatedLabourDays: Number,
  completionDate: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Generate unique inspection ID
SiteInspectionSchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('SiteInspection').countDocuments();
    this.inspectionId = `INS-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('SiteInspection', SiteInspectionSchema);
