const Project = require('../models/Project');
const Enquiry = require('../models/Enquiry');
const Quotation = require('../models/Quotation');
const Invoice = require('../models/Invoice');
const User = require('../models/User');
const SiteInspection = require('../models/SiteInspection');
const Inventory = require('../models/Inventory');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({ role: 'customer' });
    const totalEnquiries = await Enquiry.countDocuments();
    const totalProjects = await Project.countDocuments();
    const completedProjects = await Project.countDocuments({ status: 'project-closed' });
    const activeProjects = await Project.countDocuments({
      status: { $in: ['installation-in-progress', 'quotation-generated', 'customer-approval'] },
    });

    // Revenue calculation
    const invoices = await Invoice.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          totalPaid: { $sum: '$paidAmount' },
        },
      },
    ]);

    const totalRevenue = invoices[0]?.totalRevenue || 0;
    const totalPaid = invoices[0]?.totalPaid || 0;

    // Enquiries by status
    const enquiriesByStatus = await Enquiry.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Projects by status
    const projectsByStatus = await Project.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Monthly revenue
    const monthlyRevenue = await Invoice.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$invoiceDate' },
            month: { $month: '$invoiceDate' },
          },
          revenue: { $sum: '$totalAmount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json({
      summary: {
        totalCustomers,
        totalEnquiries,
        totalProjects,
        completedProjects,
        activeProjects,
        totalRevenue,
        totalPaid,
        pendingPayment: totalRevenue - totalPaid,
      },
      enquiriesByStatus,
      projectsByStatus,
      monthlyRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let dateFilter = {};

    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt.$gte = new Date(startDate);
      if (endDate) dateFilter.createdAt.$lte = new Date(endDate);
    }

    // Customer growth
    const customerGrowth = await User.aggregate([
      { $match: { role: 'customer', ...dateFilter } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // Project completion rate
    const totalProjects = await Project.countDocuments(dateFilter);
    const completedProjects = await Project.countDocuments({
      status: 'project-closed',
      ...dateFilter,
    });
    const completionRate = totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0;

    // Average project value
    const projectValues = await Invoice.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$projectId',
          totalAmount: { $first: '$totalAmount' },
        },
      },
      {
        $group: {
          _id: null,
          averageValue: { $avg: '$totalAmount' },
          maxValue: { $max: '$totalAmount' },
          minValue: { $min: '$totalAmount' },
        },
      },
    ]);

    // Top customers by value
    const topCustomers = await Invoice.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$customerId',
          totalSpent: { $sum: '$totalAmount' },
          projectCount: { $sum: 1 },
        },
      },
      { $sort: { totalSpent: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'customerDetails',
        },
      },
    ]);

    res.json({
      customerGrowth,
      completionRate,
      projectValues: projectValues[0] || {},
      topCustomers,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getInventoryAnalytics = async (req, res) => {
  try {
    const lowStockItems = await Inventory.find({
      $expr: { $lte: ['$quantity', '$minStockLevel'] },
    });

    const inventoryByCategory = await Inventory.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalValue: { $sum: { $multiply: ['$quantity', '$unitCost'] } },
          totalQuantity: { $sum: '$quantity' },
        },
      },
    ]);

    const totalInventoryValue = await Inventory.aggregate([
      {
        $group: {
          _id: null,
          totalValue: { $sum: { $multiply: ['$quantity', '$unitCost'] } },
        },
      },
    ]);

    res.json({
      lowStockItems: lowStockItems.length,
      items: lowStockItems,
      byCategory: inventoryByCategory,
      totalValue: totalInventoryValue[0]?.totalValue || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
