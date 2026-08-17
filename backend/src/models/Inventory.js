const mongoose = require('mongoose');

const InventorySchema = new mongoose.Schema({
  itemId: {
    type: String,
    unique: true,
  },
  itemName: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: [
      'chain-link-rolls',
      'fence-nets',
      'poles',
      'gates',
      'accessories',
      'tools',
      'fasteners',
    ],
    required: true,
  },
  description: String,
  sku: {
    type: String,
    unique: true,
  },
  unit: {
    type: String,
    enum: ['roll', 'piece', 'box', 'pair', 'set', 'kg', 'meter'],
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
  },
  minStockLevel: {
    type: Number,
    required: true,
  },
  maxStockLevel: Number,
  reorderLevel: Number,
  unitCost: Number,
  sellingPrice: Number,
  supplier: {
    name: String,
    contact: String,
    leadTime: Number,
  },
  location: {
    warehouse: String,
    section: String,
    shelf: String,
  },
  specifications: {
    material: String,
    dimensions: String,
    color: String,
    weight: String,
  },
  status: {
    type: String,
    enum: ['active', 'discontinued', 'obsolete'],
    default: 'active',
  },
  lastRestockedDate: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Generate unique item ID
InventorySchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('Inventory').countDocuments();
    this.itemId = `INV-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Inventory', InventorySchema);
