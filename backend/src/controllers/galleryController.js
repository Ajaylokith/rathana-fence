const Gallery = require('../models/Gallery');
const Project = require('../models/Project');

exports.createGallery = async (req, res) => {
  try {
    const { projectId, title, description, category, isPublic } = req.body;

    const gallery = new Gallery({
      projectId,
      title,
      description,
      category,
      isPublic,
      uploadedBy: req.userId,
    });

    await gallery.save();

    res.status(201).json({
      message: 'Gallery created',
      gallery,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.uploadGalleryPhotos = async (req, res) => {
  try {
    const { id } = req.params;
    const { photos } = req.body;

    const gallery = await Gallery.findById(id);
    if (!gallery) {
      return res.status(404).json({ message: 'Gallery not found' });
    }

    photos.forEach((photo) => {
      gallery.photos.push({
        url: photo.url,
        caption: photo.caption,
        uploadedAt: new Date(),
      });
    });

    await gallery.save();

    res.json({
      message: 'Photos uploaded',
      gallery,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectGallery = async (req, res) => {
  try {
    const { projectId } = req.params;
    const galleries = await Gallery.find({ projectId }).sort({ createdAt: -1 });

    res.json(galleries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPublicGallery = async (req, res) => {
  try {
    const galleries = await Gallery.find({ isPublic: true })
      .populate('projectId', 'projectName')
      .sort({ createdAt: -1 });

    res.json(galleries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const gallery = await Gallery.findById(id).populate('uploadedBy', 'firstName lastName');

    if (!gallery) {
      return res.status(404).json({ message: 'Gallery not found' });
    }

    res.json(gallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const gallery = await Gallery.findByIdAndUpdate(id, req.body, { new: true });

    if (!gallery) {
      return res.status(404).json({ message: 'Gallery not found' });
    }

    res.json({
      message: 'Gallery updated',
      gallery,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteGallery = async (req, res) => {
  try {
    const { id } = req.params;
    await Gallery.findByIdAndDelete(id);

    res.json({
      message: 'Gallery deleted',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
