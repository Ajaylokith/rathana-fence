const SiteInspection = require('../models/SiteInspection');
const Project = require('../models/Project');
const { notifyCustomer } = require('../utils/notificationService');
const { sendEmail, getEmailTemplate } = require('../utils/emailService');

exports.scheduleSiteInspection = async (req, res) => {
  try {
    const { projectId, inspectionDate, location, inspectorId, notes } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const inspection = new SiteInspection({
      projectId,
      enquiryId: project.enquiryId,
      customerId: project.customerId,
      inspectionDate: new Date(inspectionDate),
      location,
      inspectionBy: inspectorId,
      notes,
      status: 'scheduled',
    });

    await inspection.save();

    // Update project
    project.siteInspection = inspection._id;
    project.status = 'site-inspection-scheduled';
    await project.save();

    // Notify customer
    const customer = await require('../models/User').findById(project.customerId);
    const inspector = inspectorId ? await require('../models/User').findById(inspectorId) : null;

    try {
      const template = getEmailTemplate('siteInspectionScheduled', {
        customerName: customer.firstName,
        projectName: project.projectName,
        inspectionDate: new Date(inspectionDate).toDateString(),
        inspectionTime: new Date(inspectionDate).toTimeString(),
        location: location.address,
        inspectorName: inspector ? `${inspector.firstName} ${inspector.lastName}` : 'Our Team',
      });

      await sendEmail({
        to: customer.email,
        subject: 'Site Inspection Scheduled',
        html: template,
      });
    } catch (emailError) {
      console.error('Email send failed:', emailError);
    }

    await notifyCustomer(
      project.customerId,
      'site-inspection-scheduled',
      'Site Inspection Scheduled',
      `Your site inspection has been scheduled for ${new Date(inspectionDate).toDateString()}`,
      { id: inspection._id, model: 'SiteInspection' }
    );

    res.status(201).json({
      message: 'Site inspection scheduled',
      inspection,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectInspection = async (req, res) => {
  try {
    const { projectId } = req.params;
    const inspection = await SiteInspection.findOne({ projectId })
      .populate('inspectionBy', 'firstName lastName phone email')
      .populate('customerId');

    if (!inspection) {
      return res.status(404).json({ message: 'Inspection not found' });
    }

    res.json(inspection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.completeInspection = async (req, res) => {
  try {
    const { id } = req.params;
    const { observations, recommendations, measurements, estimatedLabourDays, inspectionPhotos } =
      req.body;

    const inspection = await SiteInspection.findByIdAndUpdate(
      id,
      {
        status: 'completed',
        observations,
        recommendations,
        measurements,
        estimatedLabourDays,
        inspectionPhotos,
        completionDate: new Date(),
      },
      { new: true }
    );

    if (!inspection) {
      return res.status(404).json({ message: 'Inspection not found' });
    }

    // Update project status
    await Project.findByIdAndUpdate(inspection.projectId, {
      status: 'inspection-completed',
    });

    // Notify customer
    await notifyCustomer(
      inspection.customerId,
      'inspection-completed',
      'Site Inspection Completed',
      'Your site inspection has been completed. We are preparing the quotation.',
      { id: inspection._id, model: 'SiteInspection' }
    );

    res.json({
      message: 'Inspection completed',
      inspection,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.uploadInspectionPhotos = async (req, res) => {
  try {
    const { id } = req.params;
    const { photos } = req.body;

    const inspection = await SiteInspection.findById(id);
    if (!inspection) {
      return res.status(404).json({ message: 'Inspection not found' });
    }

    inspection.inspectionPhotos = [...(inspection.inspectionPhotos || []), ...photos];
    await inspection.save();

    res.json({
      message: 'Photos uploaded successfully',
      inspection,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllInspections = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let query = {};

    if (status) {
      query.status = status;
    }

    const inspections = await SiteInspection.find(query)
      .populate('projectId')
      .populate('customerId', 'firstName lastName email')
      .populate('inspectionBy', 'firstName lastName')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ inspectionDate: -1 });

    const total = await SiteInspection.countDocuments(query);

    res.json({
      inspections,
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
