const Project = require('../models/Project');
const Enquiry = require('../models/Enquiry');
const { notifyCustomer } = require('../utils/notificationService');

exports.createProject = async (req, res) => {
  try {
    const { projectName, description, fenceType, location, projectDetails, enquiryId, assignedTo, customerId: bodyCustomerId } = req.body;
    const customerId = bodyCustomerId || req.userId;

    const project = new Project({
      customerId,
      projectName,
      description,
      fenceType,
      location,
      projectDetails,
      enquiryId,
      assignedTo,
      status: 'enquiry-submitted',
    });

    await project.save();

    // If created from enquiry, update enquiry
    if (enquiryId) {
      await Enquiry.findByIdAndUpdate(enquiryId, {
        status: 'converted',
        convertedToProjectId: project._id,
      });
    }

    res.status(201).json({
      message: 'Project created successfully',
      project,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCustomerProjects = async (req, res) => {
  try {
    const customerId = req.userId;
    const projects = await Project.find({ customerId })
      .populate('enquiryId')
      .populate('quotation')
      .populate('siteInspection')
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id)
      .populate('enquiryId')
      .populate('quotation')
      .populate('siteInspection')
      .populate('customerId', 'firstName lastName email phone');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProjectStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const project = await Project.findByIdAndUpdate(
      id,
      { status, updatedAt: new Date() },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Add to timeline
    project.timeline.push({
      stage: status,
      status: 'completed',
      completedDate: new Date(),
      notes,
    });
    await project.save();

    // Notify customer
    const statusMessages = {
      'site-inspection-scheduled': 'Site Inspection Scheduled',
      'inspection-completed': 'Site Inspection Completed',
      'quotation-generated': 'Quotation Generated',
      'customer-approval': 'Quotation Approved',
      'installation-in-progress': 'Installation Started',
      'installation-completed': 'Installation Completed',
      'project-closed': 'Project Closed',
    };

    if (statusMessages[status]) {
      await notifyCustomer(
        project.customerId,
        'project-status-updated',
        statusMessages[status],
        `Your project ${project.projectName} status has been updated to ${statusMessages[status]}`,
        { id: project._id, model: 'Project' }
      );
    }

    res.json({
      message: 'Project status updated',
      project,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProjectProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { progress } = req.body;

    if (progress < 0 || progress > 100) {
      return res.status(400).json({ message: 'Progress must be between 0 and 100' });
    }

    const project = await Project.findByIdAndUpdate(
      id,
      { progress, updatedAt: new Date() },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json({
      message: 'Project progress updated',
      project,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllProjects = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let query = {};

    if (status) {
      query.status = status;
    }

    const projects = await Project.find(query)
      .populate('customerId', 'firstName lastName email')
      .populate('enquiryId')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Project.countDocuments(query);

    res.json({
      projects,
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
