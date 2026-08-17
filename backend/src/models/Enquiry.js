const mongoose = require('mongoose');

const EnquirySchema = new mongoose.Schema({
  enquiryId: {
    type: String,
    unique: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  propertyType: {
    type: String,
    enum: ['residential', 'commercial', 'industrial', 'agricultural'],
    required: true,
  },
  landSize: {
    value: Number,
    unit: {
      type: String,
      enum: ['sqft', 'sqm', 'acres'],
    },
  },
  securityRequirement: {
    type: String,
    enum: ['low', 'medium', 'high'],
  },
  budget: {
    min: Number,
    max: Number,
  },
  description: String,
  propertyImages: [String],
  landImages: [String],
  fenceTypes: [
    {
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
  ],
  location: {
    address: String,
    city: String,
    state: String,
    zipCode: String,
    latitude: Number,
    longitude: Number,
  },
  contactPerson: String,
  preferredContactMethod: {
    type: String,
    enum: ['email', 'phone', 'whatsapp'],
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'converted'],
    default: 'pending',
  },
  notes: String,
  adminNotes: String,
  rejectionReason: String,
  adminReply: {
    message: String,
    repliedAt: Date,
    repliedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  convertedToProjectId: mongoose.Schema.Types.ObjectId,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Generate unique enquiry ID
EnquirySchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('Enquiry').countDocuments();
    this.enquiryId = `ENQ-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Enquiry', EnquirySchema);
