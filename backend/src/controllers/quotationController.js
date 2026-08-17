const Quotation = require('../models/Quotation');
const Project = require('../models/Project');
const { notifyCustomer } = require('../utils/notificationService');
const { sendEmail, getEmailTemplate } = require('../utils/emailService');

exports.createQuotation = async (req, res) => {
  try {
    const { projectId, lineItems, costBreakdown, validTill, notes, terms, conditions } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const quotation = new Quotation({
      projectId,
      customerId: project.customerId,
      enquiryId: project.enquiryId,
      lineItems,
      costBreakdown,
      validTill: new Date(validTill),
      notes,
      terms,
      conditions,
      status: 'draft',
      createdBy: req.userId,
    });

    await quotation.save();

    // Update project with quotation
    project.quotation = quotation._id;
    project.status = 'quotation-generated';
    await project.save();

    res.status(201).json({
      message: 'Quotation created successfully',
      quotation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.sendQuotation = async (req, res) => {
  try {
    const { id } = req.params;
    const quotation = await Quotation.findByIdAndUpdate(
      id,
      { status: 'sent' },
      { new: true }
    ).populate('customerId');

    if (!quotation) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    // Send email to customer
    try {
      const template = getEmailTemplate('quotationGenerated', {
        customerName: `${quotation.customerId.firstName} ${quotation.customerId.lastName}`,
        projectName: (await Project.findById(quotation.projectId)).projectName,
        quotationId: quotation.quotationId,
        amount: quotation.costBreakdown.totalCost,
        validTill: quotation.validTill.toDateString(),
        quotationLink: `${process.env.CLIENT_URL}/quotations/${quotation._id}`,
      });

      await sendEmail({
        to: quotation.customerId.email,
        subject: `Quotation ${quotation.quotationId} from Rathna Fence`,
        html: template,
      });
    } catch (emailError) {
      console.error('Email send failed:', emailError);
    }

    // Notify customer
    await notifyCustomer(
      quotation.customerId._id,
      'quotation-generated',
      'Quotation Generated',
      `Your quotation ${quotation.quotationId} is ready for review.`,
      { id: quotation._id, model: 'Quotation' }
    );

    res.json({
      message: 'Quotation sent successfully',
      quotation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.approveQuotation = async (req, res) => {
  try {
    const { id } = req.params;
    const quotation = await Quotation.findByIdAndUpdate(
      id,
      { status: 'approved', approvedDate: new Date() },
      { new: true }
    );

    if (!quotation) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    // Update project status
    const project = await Project.findByIdAndUpdate(
      quotation.projectId,
      { status: 'customer-approval' },
      { new: true }
    );

    // Notify admin
    await notifyCustomer(
      quotation.customerId,
      'quotation-approved',
      'Quotation Approved',
      'Your quotation has been approved. We will proceed with the project.'
    );

    res.json({
      message: 'Quotation approved',
      quotation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.rejectQuotation = async (req, res) => {
  try {
    const { id } = req.params;
    const { rejectionReason } = req.body;

    const quotation = await Quotation.findByIdAndUpdate(
      id,
      { status: 'rejected', rejectedDate: new Date(), rejectionReason },
      { new: true }
    );

    if (!quotation) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    res.json({
      message: 'Quotation rejected',
      quotation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectQuotation = async (req, res) => {
  try {
    const { projectId } = req.params;
    const quotation = await Quotation.findOne({ projectId })
      .populate('customerId')
      .populate('createdBy', 'firstName lastName email');

    if (!quotation) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    res.json(quotation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getQuotation = async (req, res) => {
  try {
    const { id } = req.params;
    const quotation = await Quotation.findById(id)
      .populate('customerId')
      .populate('projectId')
      .populate('createdBy', 'firstName lastName email');

    if (!quotation) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    res.json(quotation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateQuotation = async (req, res) => {
  try {
    const { id } = req.params;
    const quotation = await Quotation.findByIdAndUpdate(id, req.body, { new: true });

    if (!quotation) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    res.json({
      message: 'Quotation updated',
      quotation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.replyToQuotation = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Reply message is required' });
    }

    const quotation = await Quotation.findByIdAndUpdate(
      id,
      {
        adminReply: {
          message: message.trim(),
          repliedAt: new Date(),
          repliedBy: req.userId,
        },
      },
      { new: true }
    ).populate('customerId', 'firstName lastName email phone');

    if (!quotation) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    await notifyCustomer(
      quotation.customerId._id || quotation.customerId,
      'quotation-replied',
      'Quotation Reply Received',
      'The admin team has replied to your quotation request.',
      { id: quotation._id, model: 'Quotation' }
    );

    res.json({
      message: 'Reply sent successfully',
      quotation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCustomerQuotations = async (req, res) => {
  try {
    const customerId = req.userId;
    const quotations = await Quotation.find({ customerId })
      .populate('projectId', 'projectName')
      .populate('createdBy', 'firstName lastName')
      .sort({ createdAt: -1 });

    res.json(quotations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllQuotations = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let query = {};

    if (status) {
      query.status = status;
    }

    const quotations = await Quotation.find(query)
      .populate('customerId', 'firstName lastName email phone')
      .populate('projectId', 'projectName')
      .populate('createdBy', 'firstName lastName')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Quotation.countDocuments(query);

    res.json({
      quotations,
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
