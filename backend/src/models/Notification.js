const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  notificationId: {
    type: String,
    unique: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: [
      'enquiry-received',
      'enquiry-replied',
      'enquiry-approved',
      'enquiry-rejected',
      'quotation-generated',
      'quotation-sent',
      'quotation-approved',
      'quotation-rejected',
      'quotation-replied',
      'project-started',
      'project-updated',
      'project-completed',
      'site-inspection-scheduled',
      'inspection-completed',
      'invoice-ready',
      'payment-received',
      'message-received',
      'system-alert',
    ],
  },
  title: String,
  message: String,
  relatedId: mongoose.Schema.Types.ObjectId,
  relatedModel: {
    type: String,
    enum: ['Project', 'Quotation', 'Enquiry', 'SiteInspection', 'Invoice'],
  },
  isRead: {
    type: Boolean,
    default: false,
  },
  readAt: Date,
  notificationChannels: {
    inApp: {
      type: Boolean,
      default: true,
    },
    email: {
      type: Boolean,
      default: true,
    },
    sms: {
      type: Boolean,
      default: false,
    },
    whatsapp: {
      type: Boolean,
      default: false,
    },
  },
  sentAt: Date,
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Generate unique notification ID
NotificationSchema.pre('save', async function (next) {
  if (this.isNew) {
    this.notificationId = `NOT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
  next();
});

module.exports = mongoose.model('Notification', NotificationSchema);
