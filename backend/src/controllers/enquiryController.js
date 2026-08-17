const Enquiry = require('../models/Enquiry');
const User = require('../models/User');
const { notifyCustomer } = require('../utils/notificationService');
const { sendEnquiryEmails, sendAdminReplyEmail } = require('../utils/emailService');

exports.createEnquiry = async (req, res) => {
  try {
    const { propertyType, landSize, securityRequirement, budget, description, fenceTypes, location, preferredContactMethod } = req.body;
    const customerId = req.userId;

    const enquiry = new Enquiry({
      customerId,
      propertyType,
      landSize,
      securityRequirement,
      budget,
      description,
      fenceTypes,
      location,
      preferredContactMethod,
      propertyImages: req.body.propertyImages || [],
      landImages: req.body.landImages || [],
    });

    await enquiry.save();

    // Fetch customer details for emails (email + phone not on the token)
    const customer = await User.findById(customerId).select('firstName lastName email phone');

    // Send admin notification + customer acknowledgement (fire-and-forget style)
    // Failures are logged but never block the response
    const emailResult = await sendEnquiryEmails({ enquiry, customer });

    // Notify customer (in-app)
    await notifyCustomer(
      customerId,
      'enquiry-received',
      'Enquiry Received',
      'Your fence enquiry has been received. We will review it and get back to you soon.',
      { id: enquiry._id, model: 'Enquiry' }
    ).catch((err) => console.error('In-app notification failed:', err.message));

    res.status(201).json({
      message: 'Enquiry created successfully',
      enquiry,
      emailStatus: {
        adminNotified: emailResult.adminSent,
        confirmationSent: emailResult.customerSent,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCustomerEnquiries = async (req, res) => {
  try {
    const customerId = req.userId;
    const enquiries = await Enquiry.find({ customerId }).sort({ createdAt: -1 });

    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    res.json(enquiry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin endpoints
exports.getAllEnquiries = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let query = {};

    if (status) {
      query.status = status;
    }

    const enquiries = await Enquiry.find(query)
      .populate('customerId', 'firstName lastName email phone')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Enquiry.countDocuments(query);

    res.json({
      enquiries,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.approveEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status: 'approved' },
      { new: true }
    );

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    res.json({
      message: 'Enquiry approved',
      enquiry,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.rejectEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const { rejectionReason } = req.body;

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status: 'rejected', rejectionReason },
      { new: true }
    );

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    res.json({
      message: 'Enquiry rejected',
      enquiry,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const enquiry = await Enquiry.findByIdAndUpdate(id, req.body, { new: true });

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    res.json({
      message: 'Enquiry updated',
      enquiry,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.replyToEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Reply message is required' });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      {
        adminReply: {
          message: message.trim(),
          repliedAt: new Date(),
          repliedBy: req.userId,
        },
        status: 'approved',
      },
      { new: true }
    ).populate('customerId', 'firstName lastName email phone');

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    // Send email notification to customer (non-blocking)
    if (enquiry?.customerId) {
      const customer = await User.findById(
        enquiry.customerId._id || enquiry.customerId
      ).select('firstName lastName email');
      if (customer) {
        await sendAdminReplyEmail({ enquiry, customer, replyMessage: message.trim() });
      }
    }

    await notifyCustomer(
      enquiry.customerId._id || enquiry.customerId,
      'enquiry-replied',
      'Enquiry Reply Received',
      'The admin team has replied to your enquiry.',
      { id: enquiry._id, model: 'Enquiry' }
    );

    res.json({
      message: 'Reply sent successfully',
      enquiry,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
