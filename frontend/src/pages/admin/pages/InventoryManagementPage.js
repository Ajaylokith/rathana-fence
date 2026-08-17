import React, { useEffect, useState } from 'react';
import { FiAlertTriangle, FiBox, FiDownload, FiPlus, FiSearch, FiTruck, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import {
  Button,
  EmptyState,
  PageHeader,
  PageShell,
  Section,
  SelectInput,
  StatCard,
  TextInput,
  StatusBadge,
} from '../../../components/common/PageShell';
import { useInventoryStore } from '../../../store/useInventoryStore';

export default function InventoryManagementPage() {
  const { items, stats, lowStockItems, isLoading, fetchInventory, fetchStats, fetchLowStock, addItem, updateStock, deleteItem } = useInventoryStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formData, setFormData] = useState({ itemName: '', category: 'chain-link-rolls', unit: 'roll', minStockLevel: 0, quantity: 0, unitCost: 0 });

  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [stockUpdateData, setStockUpdateData] = useState({ id: null, itemName: '', action: 'add', quantity: 0, reason: '' });

  useEffect(() => {
    fetchInventory();
    fetchStats();
    fetchLowStock();
  }, [fetchInventory, fetchStats, fetchLowStock]);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await addItem(formData);
      toast.success('Material added successfully');
      setIsAddModalOpen(false);
      setFormData({ itemName: '', category: 'chain-link-rolls', unit: 'roll', minStockLevel: 0, quantity: 0, unitCost: 0 });
    } catch (error) {
      toast.error('Failed to add material');
    }
  };

  const handleStockUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateStock(stockUpdateData.id, { 
        quantity: stockUpdateData.quantity, 
        action: stockUpdateData.action, 
        reason: stockUpdateData.reason 
      });
      toast.success('Stock updated successfully');
      setIsStockModalOpen(false);
    } catch (error) {
      toast.error('Failed to update stock');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      try {
        await deleteItem(id);
        toast.success('Material deleted successfully');
      } catch (error) {
        toast.error('Failed to delete material');
      }
    }
  };

  const filteredItems = items?.filter(item => {
    const matchesSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) || (item.sku && item.sku.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  }) || [];

  return (
    <PageShell>
      <PageHeader
        eyebrow="Admin"
        title="Inventory Management"
        description="Monitor fence materials, stock levels, reorder points, and supplier movement."
        actions={
          <>
            <Button icon={FiDownload} variant="secondary">Export</Button>
            <Button icon={FiPlus} onClick={() => setIsAddModalOpen(true)}>Add material</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard label="Materials" value={stats?.totalItems || 0} hint="Total items in catalog." icon={FiBox} tone="sky" />
        <StatCard label="Low stock" value={stats?.lowStockCount || 0} hint="Items below min level." icon={FiAlertTriangle} tone={stats?.lowStockCount > 0 ? "rose" : "amber"} />
        <StatCard label="Incoming" value="0" hint="Supplier deliveries." icon={FiTruck} tone="emerald" />
        <StatCard label="Stock value" value={`Rs. ${(stats?.totalValue || 0).toLocaleString()}`} hint="Inventory valuation." icon={FiBox} tone="slate" />
      </div>

      <Section title="Material Ledger" className="mt-6">
        <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_220px]">
          <TextInput 
            icon={FiSearch} 
            placeholder="Search material or SKU" 
            aria-label="Search inventory" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SelectInput 
            aria-label="Filter category" 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All categories</option>
            <option value="chain-link-rolls">Chain Link Rolls</option>
            <option value="fence-nets">Fence Nets</option>
            <option value="poles">Poles</option>
            <option value="gates">Gates</option>
            <option value="accessories">Accessories</option>
            <option value="hardware">Hardware</option>
          </SelectInput>
        </div>

        {isLoading && items.length === 0 ? (
          <div className="py-10 text-center text-slate-500">Loading inventory...</div>
        ) : filteredItems.length === 0 ? (
          <EmptyState
            icon={FiBox}
            title="No inventory items found"
            description="Add materials with unit cost, available quantity, and reorder level to keep project planning accurate."
            action={<Button icon={FiPlus} onClick={() => setIsAddModalOpen(true)}>Add material</Button>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-900">
                <tr>
                  <th className="py-3 px-4 font-semibold">SKU / Item Name</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold text-right">Stock Level</th>
                  <th className="py-3 px-4 font-semibold text-right">Unit Cost</th>
                  <th className="py-3 px-4 font-semibold text-center">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map(item => (
                  <tr key={item._id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{item.itemName}</div>
                      <div className="text-xs text-slate-400">{item.itemId || item.sku || 'N/A'}</div>
                    </td>
                    <td className="py-3 px-4 capitalize">{item.category.replace(/-/g, ' ')}</td>
                    <td className="py-3 px-4 text-right">
                      <div className={`font-semibold ${item.quantity <= item.minStockLevel ? 'text-rose-600' : 'text-slate-700'}`}>
                        {item.quantity} {item.unit}
                      </div>
                      <div className="text-xs text-slate-400">Min: {item.minStockLevel}</div>
                    </td>
                    <td className="py-3 px-4 text-right">Rs. {item.unitCost?.toLocaleString() || 0}</td>
                    <td className="py-3 px-4 text-center">
                      <StatusBadge tone={item.quantity <= item.minStockLevel ? 'rose' : 'emerald'}>
                        {item.quantity <= item.minStockLevel ? 'Low Stock' : 'In Stock'}
                      </StatusBadge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => {
                            setStockUpdateData({ id: item._id, itemName: item.itemName, action: 'add', quantity: 0, reason: '' });
                            setIsStockModalOpen(true);
                          }}
                          className="text-emerald-600 hover:text-emerald-800 p-1"
                          title="Update Stock"
                        >
                          <FiEdit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item._id)}
                          className="text-rose-600 hover:text-rose-800 p-1"
                          title="Delete Item"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>

      {/* Add Material Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h3 className="text-lg font-semibold text-slate-900">Add New Material</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600"><FiX size={20} /></button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-6">
              <div className="space-y-4">
                <TextInput 
                  label="Item Name" 
                  required 
                  value={formData.itemName}
                  onChange={(e) => setFormData({...formData, itemName: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <SelectInput 
                    label="Category" 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="chain-link-rolls">Chain Link Rolls</option>
                    <option value="fence-nets">Fence Nets</option>
                    <option value="poles">Poles</option>
                    <option value="gates">Gates</option>
                    <option value="accessories">Accessories</option>
                    <option value="tools">Tools</option>
                    <option value="fasteners">Fasteners</option>
                  </SelectInput>
                  <SelectInput 
                    label="Unit" 
                    value={formData.unit}
                    onChange={(e) => setFormData({...formData, unit: e.target.value})}
                  >
                    <option value="roll">Roll</option>
                    <option value="piece">Piece</option>
                    <option value="box">Box</option>
                    <option value="pair">Pair</option>
                    <option value="set">Set</option>
                    <option value="kg">Kg</option>
                    <option value="meter">Meter</option>
                  </SelectInput>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <TextInput 
                    label="Initial Quantity" 
                    type="number" 
                    min="0"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: Number(e.target.value)})}
                  />
                  <TextInput 
                    label="Min Stock Level" 
                    type="number" 
                    min="0"
                    required
                    value={formData.minStockLevel}
                    onChange={(e) => setFormData({...formData, minStockLevel: Number(e.target.value)})}
                  />
                </div>
                <TextInput 
                  label="Unit Cost (Rs.)" 
                  type="number" 
                  min="0"
                  required
                  value={formData.unitCost}
                  onChange={(e) => setFormData({...formData, unitCost: Number(e.target.value)})}
                />
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>{isLoading ? 'Saving...' : 'Save Material'}</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Stock Modal */}
      {isStockModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h3 className="text-lg font-semibold text-slate-900">Update Stock</h3>
              <button onClick={() => setIsStockModalOpen(false)} className="text-slate-400 hover:text-slate-600"><FiX size={20} /></button>
            </div>
            <form onSubmit={handleStockUpdateSubmit} className="p-6">
              <div className="mb-4">
                <p className="text-sm text-slate-600">Updating stock for: <strong className="text-slate-900">{stockUpdateData.itemName}</strong></p>
              </div>
              <div className="space-y-4">
                <SelectInput 
                  label="Action" 
                  value={stockUpdateData.action}
                  onChange={(e) => setStockUpdateData({...stockUpdateData, action: e.target.value})}
                >
                  <option value="add">Add Stock (Receive)</option>
                  <option value="remove">Remove Stock (Use/Waste)</option>
                </SelectInput>
                <TextInput 
                  label="Quantity" 
                  type="number" 
                  min="1"
                  required
                  value={stockUpdateData.quantity}
                  onChange={(e) => setStockUpdateData({...stockUpdateData, quantity: Number(e.target.value)})}
                />
                <TextInput 
                  label="Reason (Optional)" 
                  value={stockUpdateData.reason}
                  onChange={(e) => setStockUpdateData({...stockUpdateData, reason: e.target.value})}
                  placeholder="e.g. New delivery, Damaged"
                />
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <Button type="button" variant="secondary" onClick={() => setIsStockModalOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>{isLoading ? 'Updating...' : 'Update'}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PageShell>
  );
}
