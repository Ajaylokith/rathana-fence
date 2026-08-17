const mongoose = require('mongoose');

const InvoiceSchema = new mongoose.Schema({
  invoiceId: {
    type: String,
    unique: true,
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
  },
  quotationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quotation',
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  invoiceDate: {
    type: Date,
    default: Date.now,
  },
  dueDate: Date,
  lineItems: [
    {
      description: String,
      quantity: Number,
      unit: String,
      unitPrice: Number,
      totalPrice: Number,
    },
  ],
  subtotal: Number,
  taxPercentage: Number,
  tax: Number,
  discount: Number,
  totalAmount: Number,
  paidAmount: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['draft', 'sent', 'viewed', 'paid', 'partially-paid', 'overdue', 'cancelled'],
    default: 'draft',
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'cheque', 'bank-transfer', 'credit-card', 'upi'],
  },
  paymentDate: Date,
  notes: String,
  terms: String,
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

// Generate unique invoice ID
InvoiceSchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('Invoice').countDocuments();
    this.invoiceId = `INV-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Invoice', InvoiceSchema);
