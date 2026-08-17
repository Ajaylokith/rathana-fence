const Invoice = require('../models/Invoice');
const Quotation = require('../models/Quotation');
const Project = require('../models/Project');

exports.createInvoice = async (req, res) => {
  try {
    const { projectId, quotationId, lineItems, subtotal, tax, discount, dueDate, notes } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const totalAmount = subtotal + tax - discount;

    const invoice = new Invoice({
      projectId,
      quotationId,
      customerId: project.customerId,
      lineItems,
      subtotal,
      tax,
      discount,
      totalAmount,
      dueDate: new Date(dueDate),
      notes,
      createdBy: req.userId,
    });

    await invoice.save();

    res.status(201).json({
      message: 'Invoice created',
      invoice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const invoice = await Invoice.findById(id)
      .populate('projectId')
      .populate('customerId')
      .populate('createdBy', 'firstName lastName');

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectInvoices = async (req, res) => {
  try {
    const { projectId } = req.params;
    const invoices = await Invoice.find({ projectId }).sort({ invoiceDate: -1 });

    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCustomerInvoices = async (req, res) => {
  try {
    const customerId = req.userId;
    const invoices = await Invoice.find({ customerId })
      .populate('projectId')
      .sort({ invoiceDate: -1 });

    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateInvoiceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const invoice = await Invoice.findByIdAndUpdate(id, { status }, { new: true });

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    res.json({
      message: 'Invoice status updated',
      invoice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.recordPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { paidAmount, paymentMethod, paymentDate } = req.body;

    const invoice = await Invoice.findById(id);
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    invoice.paidAmount += paidAmount;
    invoice.paymentMethod = paymentMethod;
    invoice.paymentDate = new Date(paymentDate);

    if (invoice.paidAmount >= invoice.totalAmount) {
      invoice.status = 'paid';
    } else if (invoice.paidAmount > 0) {
      invoice.status = 'partially-paid';
    }

    await invoice.save();

    res.json({
      message: 'Payment recorded',
      invoice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllInvoices = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let query = {};

    if (status) {
      query.status = status;
    }

    const invoices = await Invoice.find(query)
      .populate('customerId', 'firstName lastName email')
      .populate('projectId', 'projectName')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ invoiceDate: -1 });

    const total = await Invoice.countDocuments(query);

    res.json({
      invoices,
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
