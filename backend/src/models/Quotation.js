const mongoose = require('mongoose');

const QuotationSchema = new mongoose.Schema({
  quotationId: {
    type: String,
    unique: true,
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  enquiryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Enquiry',
  },
  lineItems: [
    {
      description: String,
      quantity: Number,
      unit: String,
      unitPrice: Number,
      totalPrice: Number,
    },
  ],
  costBreakdown: {
    materialCost: Number,
    labourCost: Number,
    transportationCost: Number,
    miscellaneousCost: Number,
    subtotal: Number,
    taxPercentage: Number,
    tax: Number,
    discount: Number,
    totalCost: Number,
  },
  validTill: Date,
  status: {
    type: String,
    enum: ['draft', 'sent', 'viewed', 'approved', 'rejected', 'expired'],
    default: 'draft',
  },
  notes: String,
  terms: String,
  conditions: String,
  approvedDate: Date,
  rejectedDate: Date,
  rejectionReason: String,
  adminReply: {
    message: String,
    repliedAt: Date,
    repliedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  pdfUrl: String,
  createdBy: {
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

// Generate unique quotation ID
QuotationSchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('Quotation').countDocuments();
    this.quotationId = `QT-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Quotation', QuotationSchema);
