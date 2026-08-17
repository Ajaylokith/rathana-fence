import React, { useState, useEffect, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiClock, FiDollarSign, FiEdit3, FiFileText, FiMessageSquare, FiSave, FiSend, FiX } from 'react-icons/fi';
import {
  ActionTile,
  Button,
  EmptyState,
  PageHeader,
  PageShell,
  Section,
  StatCard,
  StatusBadge,
} from '../../../components/common/PageShell';
import { useTranslation } from '../../../store/languageStore';
import { useQuotationStore } from '../../../store/useQuotationStore';

const statusTones = {
  draft: 'slate',
  sent: 'sky',
  viewed: 'amber',
  approved: 'emerald',
  rejected: 'rose',
  expired: 'slate',
};

const formatMoney = (v) => `Rs. ${Math.round(Number(v) || 0).toLocaleString('en-IN')}`;

// ─── Cost Breakdown Editor Modal ──────────────────────────────────────────────
function CostBreakdownEditor({ quotation, onClose, onSaved }) {
  const { updateCostBreakdown } = useQuotationStore();
  const { t } = useTranslation();
  const [saving, setSaving] = useState(false);
  const [fields, setFields] = useState({
    materialCost: 0,
    labourCost: 0,
    transportationCost: 0,
    miscellaneousCost: 0,
    taxPercentage: 0,
    discount: 0,
  });

  // Seed form from the existing quotation cost breakdown
  useEffect(() => {
    if (quotation?.costBreakdown) {
      const cb = quotation.costBreakdown;
      setFields({
        materialCost: cb.materialCost || 0,
        labourCost: cb.labourCost || 0,
        transportationCost: cb.transportationCost || 0,
        miscellaneousCost: cb.miscellaneousCost || 0,
        taxPercentage: cb.taxPercentage || 0,
        discount: cb.discount || 0,
      });
    }
  }, [quotation]);

  // Live auto-calculation
  const computed = useMemo(() => {
    const subtotal =
      Number(fields.materialCost) +
      Number(fields.labourCost) +
      Number(fields.transportationCost) +
      Number(fields.miscellaneousCost);
    const tax = subtotal * (Number(fields.taxPercentage) / 100);
    const totalCost = subtotal + tax - Number(fields.discount);
    return { subtotal, tax, totalCost: Math.max(0, totalCost) };
  }, [fields]);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const costBreakdown = {
        materialCost: Number(fields.materialCost),
        labourCost: Number(fields.labourCost),
        transportationCost: Number(fields.transportationCost),
        miscellaneousCost: Number(fields.miscellaneousCost),
        taxPercentage: Number(fields.taxPercentage),
        discount: Number(fields.discount),
        subtotal: computed.subtotal,
        tax: computed.tax,
        totalCost: computed.totalCost,
      };
      await updateCostBreakdown(quotation._id, costBreakdown);
      toast.success('Cost breakdown updated successfully');
      onSaved();
    } catch (error) {
      toast.error('Failed to update cost breakdown');
    } finally {
      setSaving(false);
    }
  };

  const inputRows = [
    { name: 'materialCost', label: 'Material Cost', icon: '🧱' },
    { name: 'labourCost', label: 'Labour Cost', icon: '👷' },
    { name: 'transportationCost', label: 'Transportation', icon: '🚛' },
    { name: 'miscellaneousCost', label: 'Miscellaneous', icon: '📦' },
    { name: 'taxPercentage', label: 'Tax Percentage (%)', icon: '📊' },
    { name: 'discount', label: 'Discount', icon: '🏷️' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 p-0 sm:p-4">
      <div className="w-full sm:max-w-xl max-h-[95vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6 rounded-t-2xl sm:rounded-t-xl">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Edit Cost Breakdown</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {quotation.quotationId} · {quotation.customerId?.firstName} {quotation.customerId?.lastName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-5 sm:px-6 space-y-4">
          {inputRows.map((row) => (
            <div key={row.name} className="flex items-center gap-3">
              <span className="text-lg flex-shrink-0 w-8 text-center">{row.icon}</span>
              <div className="flex-1 min-w-0">
                <label htmlFor={`cb-${row.name}`} className="block text-xs font-semibold text-slate-500 mb-1">
                  {row.label}
                </label>
                <input
                  id={`cb-${row.name}`}
                  type="number"
                  name={row.name}
                  value={fields[row.name]}
                  onChange={handleFieldChange}
                  min="0"
                  step={row.name === 'taxPercentage' ? '0.5' : '100'}
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>
          ))}

          {/* Computed summary */}
          <div className="mt-2 rounded-lg bg-gradient-to-br from-emerald-50 to-sky-50 p-4 ring-1 ring-emerald-100">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">{formatMoney(computed.subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax ({fields.taxPercentage}%)</span>
                <span className="font-semibold text-slate-900">{formatMoney(computed.tax)}</span>
              </div>
              {Number(fields.discount) > 0 && (
                <div className="flex justify-between text-rose-600">
                  <span>Discount</span>
                  <span className="font-semibold">− {formatMoney(fields.discount)}</span>
                </div>
              )}
              <div className="border-t border-emerald-200 pt-2 mt-2 flex justify-between">
                <span className="font-bold text-slate-900 text-base">Total</span>
                <span className="font-black text-emerald-800 text-xl">{formatMoney(computed.totalCost)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 border-t border-slate-200 bg-white px-5 py-4 sm:px-6 flex justify-end gap-3 rounded-b-xl">
          <Button variant="secondary" onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button icon={FiSave} onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function QuotationManagementPage() {
  const { t } = useTranslation();
  const { quotations, loading, fetchAllQuotations, replyToQuotation } = useQuotationStore();
  const [replyModal, setReplyModal] = useState({ open: false, quotation: null });
  const [replyMessage, setReplyMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [costEditor, setCostEditor] = useState({ open: false, quotation: null });

  useEffect(() => {
    fetchAllQuotations();
  }, [fetchAllQuotations]);

  const handleReply = async () => {
    if (!replyMessage.trim()) {
      toast.error('Please enter a reply message');
      return;
    }
    setSending(true);
    try {
      await replyToQuotation(replyModal.quotation._id, replyMessage);
      toast.success(t('replySent'));
      setReplyModal({ open: false, quotation: null });
      setReplyMessage('');
      // fetchQuotations will be refreshed by store action
    } catch (error) {
      toast.error('Failed to send reply');
    } finally {
      setSending(false);
    }
  };

  const counts = {
    drafts: quotations.filter((q) => q.status === 'draft').length,
    sent: quotations.filter((q) => q.status === 'sent').length,
    approved: quotations.filter((q) => q.status === 'approved').length,
    totalValue: quotations.reduce((sum, q) => sum + (q.costBreakdown?.totalCost || 0), 0),
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow={t('adminConsole')}
        title={t('quotationManagement')}
        description="Build estimates, send quotations, and monitor customer approvals from one screen."
        actions={<Button icon={FiEdit3}>{t('draftQuotation')}</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Drafts" value={String(counts.drafts)} hint="Draft quotes." icon={FiEdit3} tone="slate" />
        <StatCard label={t('sent')} value={String(counts.sent)} hint="Sent quotes." icon={FiSend} tone="sky" />
        <StatCard label={t('approved')} value={String(counts.approved)} hint="Approved quotes." icon={FiCheckCircle} tone="emerald" />
        <StatCard label="Quote value" value={`Rs. ${counts.totalValue.toLocaleString()}`} hint="Total value quoted." icon={FiDollarSign} tone="amber" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <ActionTile icon={FiFileText} title="Itemized estimate" description="Separate material, labour, transport, and tax lines for cleaner approvals." />
        <ActionTile icon={FiClock} title="Follow-up cadence" description="Keep sent quotations visible until customers approve or reject them." />
        <ActionTile icon={FiDollarSign} title="Margin clarity" description="Compare expected cost against quoted value before sending." />
      </div>

      <Section title="Quotation List" className="mt-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600" />
          </div>
        ) : quotations.length === 0 ? (
          <EmptyState
            icon={FiFileText}
            title={t('noQuotations')}
            description="Once a project has measurements and material selections, quotations can be drafted and sent here."
            action={<Button icon={FiEdit3}>Create first quotation</Button>}
          />
        ) : (
          <>
            {/* Desktop table — hidden on mobile */}
            <div className="overflow-x-auto hidden md:block">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 hidden lg:table-cell">Valid Till</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {quotations.map((qt) => (
                    <tr key={qt._id} className="hover:bg-slate-50 transition">
                      <td className="px-4 py-4 font-mono text-xs text-slate-500">{qt.quotationId}</td>
                      <td className="px-4 py-4">
                        <p className="font-semibold text-slate-900">
                          {qt.customerId?.firstName} {qt.customerId?.lastName}
                        </p>
                        <p className="text-xs text-slate-500">{qt.customerId?.email}</p>
                      </td>
                      <td className="px-4 py-4 font-semibold text-slate-900">
                        Rs. {(qt.costBreakdown?.totalCost || 0).toLocaleString()}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge tone={statusTones[qt.status] || 'slate'}>{qt.status}</StatusBadge>
                        {qt.adminReply?.message && (
                          <span className="ml-2 text-xs text-emerald-600" title={qt.adminReply.message}>&#10003; Replied</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-slate-500 text-xs hidden lg:table-cell">
                        {qt.validTill ? new Date(qt.validTill).toLocaleDateString() : '\u2014'}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setCostEditor({ open: true, quotation: qt })}
                            className="rounded-md bg-amber-50 p-2 text-amber-700 transition hover:bg-amber-100"
                            title="Edit cost breakdown"
                          >
                            <FiDollarSign className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              setReplyModal({ open: true, quotation: qt });
                              setReplyMessage(qt.adminReply?.message || '');
                            }}
                            className="rounded-md bg-sky-50 p-2 text-sky-700 transition hover:bg-sky-100"
                            title={t('reply')}
                          >
                            <FiMessageSquare className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile card list — visible only on mobile */}
            <div className="space-y-3 md:hidden">
              {quotations.map((qt) => (
                <div key={qt._id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">
                        {qt.customerId?.firstName} {qt.customerId?.lastName}
                      </p>
                      <p className="text-xs text-slate-500 font-mono">{qt.quotationId}</p>
                    </div>
                    <StatusBadge tone={statusTones[qt.status] || 'slate'}>{qt.status}</StatusBadge>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-emerald-800">
                      Rs. {(qt.costBreakdown?.totalCost || 0).toLocaleString()}
                    </span>
                    {qt.validTill && (
                      <span className="text-xs text-slate-500">
                        Valid till {new Date(qt.validTill).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  {qt.adminReply?.message && (
                    <p className="text-xs text-emerald-600 mb-3">&#10003; Replied</p>
                  )}
                  <div className="flex gap-2 border-t border-slate-100 pt-3">
                    <button
                      onClick={() => setCostEditor({ open: true, quotation: qt })}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-50 px-3 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                    >
                      <FiDollarSign className="h-4 w-4" /> Edit Cost
                    </button>
                    <button
                      onClick={() => {
                        setReplyModal({ open: true, quotation: qt });
                        setReplyMessage(qt.adminReply?.message || '');
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-sky-50 px-3 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
                    >
                      <FiMessageSquare className="h-4 w-4" /> {t('reply')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </Section>

      {/* Cost Breakdown Editor Modal */}
      {costEditor.open && (
        <CostBreakdownEditor
          quotation={costEditor.quotation}
          onClose={() => setCostEditor({ open: false, quotation: null })}
          onSaved={() => {
            setCostEditor({ open: false, quotation: null });
            fetchQuotations();
          }}
        />
      )}

      {/* Reply Modal */}
      {replyModal.open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 p-0 sm:p-4">
          <div className="w-full sm:max-w-lg max-h-[95vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white p-6 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">{t('replyToQuotation')}</h3>
              <button
                onClick={() => setReplyModal({ open: false, quotation: null })}
                className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>
            <div className="mb-4 rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Customer</p>
              <p className="font-semibold text-slate-900">
                {replyModal.quotation?.customerId?.firstName} {replyModal.quotation?.customerId?.lastName}
              </p>
              <p className="text-xs text-slate-500 mt-1">{replyModal.quotation?.customerId?.email}</p>
              <div className="mt-2 flex flex-wrap gap-4">
                <span className="text-sm text-slate-600">Amount: <strong>Rs. {(replyModal.quotation?.costBreakdown?.totalCost || 0).toLocaleString()}</strong></span>
                <StatusBadge tone={statusTones[replyModal.quotation?.status] || 'slate'}>
                  {replyModal.quotation?.status}
                </StatusBadge>
              </div>
            </div>
            <textarea
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
              placeholder={t('typeYourReply')}
              className="min-h-[120px] w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            />
            <div className="mt-4 flex flex-col sm:flex-row justify-end gap-3">
              <Button variant="secondary" onClick={() => setReplyModal({ open: false, quotation: null })}>
                {t('cancel')}
              </Button>
              <Button icon={FiMessageSquare} onClick={handleReply} disabled={sending}>
                {sending ? t('sending') : t('sendReply')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
