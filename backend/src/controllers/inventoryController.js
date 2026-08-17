const Inventory = require('../models/Inventory');

exports.addInventoryItem = async (req, res) => {
  try {
    const {
      itemName,
      category,
      description,
      sku,
      unit,
      quantity,
      minStockLevel,
      maxStockLevel,
      unitCost,
      sellingPrice,
      supplier,
      location,
      specifications,
    } = req.body;

    const item = new Inventory({
      itemName,
      category,
      description,
      sku,
      unit,
      quantity,
      minStockLevel,
      maxStockLevel,
      unitCost,
      sellingPrice,
      supplier,
      location,
      specifications,
    });

    await item.save();

    res.status(201).json({
      message: 'Inventory item added',
      item,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getInventory = async (req, res) => {
  try {
    const { category, page = 1, limit = 10, search } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { itemName: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const items = await Inventory.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Inventory.countDocuments(query);

    res.json({
      items,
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

exports.getInventoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Inventory.findById(id);

    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateInventoryStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, action = 'set' } = req.body;

    const item = await Inventory.findById(id);
    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }

    if (action === 'add') {
      item.quantity += quantity;
    } else if (action === 'subtract') {
      item.quantity -= quantity;
      if (item.quantity < 0) item.quantity = 0;
    } else {
      item.quantity = quantity;
    }

    item.lastRestockedDate = new Date();
    await item.save();

    // Check if low stock
    const isLowStock = item.quantity <= item.minStockLevel;

    res.json({
      message: 'Stock updated',
      item,
      isLowStock,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLowStockItems = async (req, res) => {
  try {
    const items = await Inventory.find({
      $expr: { $lte: ['$quantity', '$minStockLevel'] },
    });

    res.json({
      message: 'Low stock items',
      items,
      count: items.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateInventoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Inventory.findByIdAndUpdate(id, req.body, { new: true });

    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }

    res.json({
      message: 'Inventory item updated',
      item,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteInventoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    await Inventory.findByIdAndDelete(id);

    res.json({
      message: 'Inventory item deleted',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getInventoryStats = async (req, res) => {
  try {
    const totalItems = await Inventory.countDocuments();
    const activeItems = await Inventory.countDocuments({ status: 'active' });
    const lowStockItems = await Inventory.countDocuments({
      $expr: { $lte: ['$quantity', '$minStockLevel'] },
    });

    const inventory = await Inventory.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalValue: { $sum: { $multiply: ['$quantity', '$unitCost'] } },
        },
      },
    ]);

    res.json({
      totalItems,
      activeItems,
      lowStockItems,
      byCategory: inventory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
