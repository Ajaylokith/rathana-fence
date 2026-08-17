import React, { useState } from 'react';
import toast from 'react-hot-toast';
import {
  FiEdit2,
  FiMail,
  FiMapPin,
  FiPhone,
  FiPlus,
  FiSearch,
  FiUser,
  FiUsers,
  FiX,
} from 'react-icons/fi';
import {
  Button,
  EmptyState,
  PageHeader,
  PageShell,
  Section,
  SelectInput,
  StatCard,
  StatusBadge,
  TextInput,
} from '../../../components/common/PageShell';

/* ─── Blank customer template ─────────────────────────────── */
const blankCustomer = () => ({
  id: Date.now(),
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  propertyType: 'residential',
  city: '',
  state: '',
  address: '',
  notes: '',
  status: 'active',
  createdAt: new Date().toISOString(),
});

/* ─── Add / Edit Customer Modal ────────────────────────────── */
function CustomerModal({ customer, onClose, onSave }) {
  const [form, setForm] = useState({ ...customer });
  const isNew = !customer.firstName;

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.firstName.trim()) { toast.error('First name is required'); return; }
    if (!form.phone.trim())     { toast.error('Phone number is required'); return; }
    if (!form.email.trim())     { toast.error('Email is required'); return; }
    onSave(form);
    toast.success(isNew ? 'Customer added!' : 'Customer updated!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4">
      <div className="w-full sm:max-w-xl max-h-[96vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#123524] px-5 py-4 rounded-t-2xl sm:rounded-t-xl">
          <div>
            <h2 className="text-base font-bold text-white">
              {isNew ? 'Add New Customer' : 'Edit Customer'}
            </h2>
            <p className="text-xs text-emerald-100/70 mt-0.5">
              {isNew ? 'Create a customer record manually in the admin portal.' : 'Update customer contact and project details.'}
            </p>
          </div>
          <button onClick={onClose} className="rounded-md p-1.5 text-emerald-100/70 hover:bg-white/10 hover:text-white transition">
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Personal Info */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">Personal Information</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput
                label="First Name *"
                icon={FiUser}
                name="firstName"
                placeholder="e.g. Ramesh"
                value={form.firstName}
                onChange={handle}
                required
              />
              <TextInput
                label="Last Name *"
                name="lastName"
                placeholder="e.g. Kumar"
                value={form.lastName}
                onChange={handle}
                required
              />
              <TextInput
                label="Email Address *"
                icon={FiMail}
                type="email"
                name="email"
                placeholder="ramesh@example.com"
                value={form.email}
                onChange={handle}
                required
              />
              <TextInput
                label="Phone Number *"
                icon={FiPhone}
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={handle}
                required
              />
            </div>
            <div className="mt-4">
              <TextInput
                label="Company / Organisation"
                name="company"
                placeholder="e.g. ABC Industries (optional)"
                value={form.company}
                onChange={handle}
              />
            </div>
          </div>

          {/* Property & Location */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">Property & Location</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectInput
                label="Property Type"
                name="propertyType"
                value={form.propertyType}
                onChange={handle}
              >
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
                <option value="agricultural">Agricultural</option>
              </SelectInput>
              <SelectInput
                label="Status"
                name="status"
                value={form.status}
                onChange={handle}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="follow-up">Follow-up needed</option>
              </SelectInput>
              <TextInput
                label="City"
                name="city"
                placeholder="e.g. Coimbatore"
                value={form.city}
                onChange={handle}
              />
              <TextInput
                label="State"
                name="state"
                placeholder="e.g. Tamil Nadu"
                value={form.state}
                onChange={handle}
              />
            </div>
            <div className="mt-4">
              <TextInput
                label="Full Address"
                icon={FiMapPin}
                name="address"
                placeholder="Street, area, pincode"
                value={form.address}
                onChange={handle}
              />
            </div>
          </div>

          {/* Notes */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">Admin Notes</p>
            <label className="block">
              <textarea
                name="notes"
                rows={3}
                placeholder="Any internal notes about this customer, project requirements, follow-up reminders…"
                value={form.notes}
                onChange={handle}
                className="min-h-[80px] w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </label>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-1 border-t border-slate-100">
            <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit" icon={isNew ? FiPlus : FiEdit2}>
              {isNew ? 'Add Customer' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Status tone map ──────────────────────────────────────── */
const statusTone = { active: 'emerald', inactive: 'slate', 'follow-up': 'amber' };
const statusLabel = { active: 'Active', inactive: 'Inactive', 'follow-up': 'Follow-up' };

/* ─── Customer Card ────────────────────────────────────────── */
function CustomerCard({ customer, onEdit }) {
  const initials = `${customer.firstName[0] || ''}${customer.lastName[0] || ''}`.toUpperCase();

  return (
    <div className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      {/* Avatar */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
        {initials || <FiUser className="h-4 w-4" />}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <p className="font-semibold text-slate-900">
              {customer.firstName} {customer.lastName}
            </p>
            {customer.company && (
              <p className="text-xs text-slate-500">{customer.company}</p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <StatusBadge tone={statusTone[customer.status]}>
              {statusLabel[customer.status]}
            </StatusBadge>
            <button
              onClick={() => onEdit(customer)}
              className="rounded-md bg-slate-50 p-1.5 text-slate-500 ring-1 ring-slate-200 hover:bg-emerald-50 hover:text-emerald-700 transition"
              title="Edit customer"
            >
              <FiEdit2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          {customer.email && (
            <span className="flex items-center gap-1">
              <FiMail className="h-3 w-3" />{customer.email}
            </span>
          )}
          {customer.phone && (
            <span className="flex items-center gap-1">
              <FiPhone className="h-3 w-3" />{customer.phone}
            </span>
          )}
          {(customer.city || customer.state) && (
            <span className="flex items-center gap-1">
              <FiMapPin className="h-3 w-3" />
              {[customer.city, customer.state].filter(Boolean).join(', ')}
            </span>
          )}
          <span className="capitalize">🏠 {customer.propertyType}</span>
        </div>

        {customer.notes && (
          <p className="mt-2 text-xs text-slate-500 italic line-clamp-1">📝 {customer.notes}</p>
        )}
      </div>
    </div>
  );
}

/* ─── Main Page ────────────────────────────────────────────── */
export default function CustomerManagementPage() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modal, setModal] = useState({ open: false, customer: null });

  const openAdd  = () => setModal({ open: true, customer: blankCustomer() });
  const openEdit = (c) => setModal({ open: true, customer: c });
  const closeModal = () => setModal({ open: false, customer: null });

  const handleSave = (saved) => {
    setCustomers((prev) => {
      const exists = prev.find((c) => c.id === saved.id);
      return exists ? prev.map((c) => (c.id === saved.id ? saved : c)) : [...prev, saved];
    });
  };

  const filtered = customers.filter((c) => {
    const term = search.toLowerCase();
    const matchSearch =
      !term ||
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.phone.includes(term) ||
      c.company.toLowerCase().includes(term) ||
      c.city.toLowerCase().includes(term);
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const counts = {
    total:    customers.length,
    active:   customers.filter((c) => c.status === 'active').length,
    followUp: customers.filter((c) => c.status === 'follow-up').length,
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Admin"
        title="Customer Management"
        description="Add, search and manage customer contact details, property type, and follow-up status."
        actions={
          <Button icon={FiPlus} onClick={openAdd}>Add customer</Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <StatCard label="Total Customers"   value={String(counts.total)}    hint="All registered customers."       icon={FiUsers}  tone="sky"     />
        <StatCard label="Active"            value={String(counts.active)}   hint="Currently active customers."     icon={FiUser}   tone="emerald" />
        <StatCard label="Follow-up Needed"  value={String(counts.followUp)} hint="Customers needing follow-up."    icon={FiSearch} tone="amber"   />
      </div>

      <Section title="Customer Directory">
        {/* Filters */}
        <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_180px_auto]">
          <TextInput
            icon={FiSearch}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, phone, city…"
            aria-label="Search customers"
          />
          <SelectInput
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="follow-up">Follow-up</option>
          </SelectInput>
          <Button variant="secondary" icon={FiPlus} onClick={openAdd}>Add</Button>
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={FiUsers}
            title={search || statusFilter !== 'all' ? 'No matching customers' : 'No customers yet'}
            description={
              search || statusFilter !== 'all'
                ? 'Try a different search term or clear the filter.'
                : 'Click "Add customer" to create the first customer record.'
            }
            action={
              !search && statusFilter === 'all' && (
                <Button icon={FiPlus} onClick={openAdd}>Add first customer</Button>
              )
            }
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((c) => (
              <CustomerCard key={c.id} customer={c} onEdit={openEdit} />
            ))}
          </div>
        )}
      </Section>

      {modal.open && (
        <CustomerModal
          customer={modal.customer}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </PageShell>
  );
}
