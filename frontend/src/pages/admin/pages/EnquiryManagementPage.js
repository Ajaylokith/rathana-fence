import React, { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiFileText, FiMessageSquare, FiSearch, FiX, FiXCircle } from 'react-icons/fi';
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
import { useEnquiryStore } from '../../../store/useEnquiryStore';
import { enquiryAPI } from '../../../utils/api';
import { useTranslation } from '../../../store/languageStore';

const statusTones = {
  pending: 'amber',
  approved: 'emerald',
  rejected: 'rose',
  converted: 'sky',
};

export default function EnquiryManagementPage() {
  const { t } = useTranslation();
  const { enquiries, isLoading: loading, fetchAllEnquiries, approveEnquiry: storeApprove, rejectEnquiry: storeReject } = useEnquiryStore();
  const [status, setStatus] = useState('all');
  const [replyModal, setReplyModal] = useState({ open: false, enquiry: null });
  const [replyMessage, setReplyMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchEnquiries = useCallback(() => {
    const params = {};
    if (status !== 'all') params.status = status;
    fetchAllEnquiries(params);
  }, [status, fetchAllEnquiries]);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const handleApprove = async (id) => {
    try {
      await storeApprove(id);
      toast.success('Enquiry approved');
    } catch (error) {
      toast.error('Failed to approve enquiry');
    }
  };

  const handleReject = async (id) => {
    try {
      await storeReject(id, 'Rejected by admin');
      toast.success('Enquiry rejected');
    } catch (error) {
      toast.error('Failed to reject enquiry');
    }
  };

  const handleReply = async () => {
    if (!replyMessage.trim()) {
      toast.error('Please enter a reply message');
      return;
    }
    setSending(true);
    try {
      await enquiryAPI.replyToEnquiry(replyModal.enquiry._id, replyMessage);
      toast.success(t('replySent'));
      setReplyModal({ open: false, enquiry: null });
      setReplyMessage('');
      fetchEnquiries();
    } catch (error) {
      toast.error('Failed to send reply');
    } finally {
      setSending(false);
    }
  };

  const filteredEnquiries = enquiries.filter((enq) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    const customerName = `${enq.customerId?.firstName || ''} ${enq.customerId?.lastName || ''}`.toLowerCase();
    const location = `${enq.location?.city || ''} ${enq.location?.address || ''}`.toLowerCase();
    return customerName.includes(query) || location.includes(query) || (enq.enquiryId || '').toLowerCase().includes(query);
  });

  const counts = {
    new: enquiries.filter((e) => e.status === 'pending').length,
    approved: enquiries.filter((e) => e.status === 'approved').length,
    rejected: enquiries.filter((e) => e.status === 'rejected').length,
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow={t('adminConsole')}
        title={t('enquiryManagement')}
        description="Review incoming requests, approve site inspections, and keep customers informed."
        actions={
          <>
            <Button icon={FiCheckCircle}>{t('approveSelected')}</Button>
            <Button icon={FiXCircle} variant="secondary">{t('reject')}</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t('newEnquiries')} value={String(counts.new)} hint="Unreviewed requests." icon={FiFileText} tone="emerald" />
        <StatCard label={t('approved')} value={String(counts.approved)} hint="Approved enquiries." icon={FiCheckCircle} tone="sky" />
        <StatCard label={t('rejected')} value={String(counts.rejected)} hint="Rejected enquiries." icon={FiXCircle} tone="rose" />
      </div>

      <Section title={t('enquiryList')} className="mt-6">
        <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_220px_auto]">
          <TextInput
            icon={FiSearch}
            placeholder="Search customer, location, or enquiry ID"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search enquiries"
          />
          <SelectInput value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter status">
            <option value="all">All statuses</option>
            <option value="pending">Pending review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </SelectInput>
          <Button variant="secondary" onClick={fetchEnquiries}>{t('apply')}</Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600" />
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <EmptyState
            icon={FiFileText}
            title={t('noEnquiries')}
            description="New customer requests will appear here with contact details, site location, and uploaded property images."
          />
        ) : (
          <>
            {/* Mobile card list — visible only on mobile */}
            <div className="space-y-3 md:hidden">
              {filteredEnquiries.map((enq) => (
                <div key={enq._id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">
                        {enq.customerId?.firstName} {enq.customerId?.lastName}
                      </p>
                      <p className="text-xs text-slate-500 font-mono">{enq.enquiryId}</p>
                    </div>
                    <StatusBadge tone={statusTones[enq.status] || 'slate'}>{enq.status}</StatusBadge>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 mb-3">
                    {enq.propertyType && <span className="capitalize">🏠 {enq.propertyType}</span>}
                    {enq.location?.city && <span>📍 {enq.location.city}{enq.location.state ? `, ${enq.location.state}` : ''}</span>}
                    <span>📅 {new Date(enq.createdAt).toLocaleDateString()}</span>
                  </div>
                  {enq.adminReply?.message && (
                    <p className="text-xs text-emerald-600 mb-3">&#10003; Replied</p>
                  )}
                  <div className="flex gap-2 border-t border-slate-100 pt-3">
                    {enq.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApprove(enq._id)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                        >
                          <FiCheckCircle className="h-4 w-4" /> Approve
                        </button>
                        <button
                          onClick={() => handleReject(enq._id)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-rose-50 px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
                        >
                          <FiXCircle className="h-4 w-4" /> Reject
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => {
                        setReplyModal({ open: true, enquiry: enq });
                        setReplyMessage(enq.adminReply?.message || '');
                      }}
                      className={`${enq.status === 'pending' ? '' : 'flex-1'} inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-50 px-3 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-100`}
                    >
                      <FiMessageSquare className="h-4 w-4" /> {t('reply')}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop table — hidden on mobile */}
            <div className="overflow-x-auto hidden md:block">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Property</th>
                    <th className="px-4 py-3 hidden lg:table-cell">Location</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 hidden lg:table-cell">Date</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredEnquiries.map((enq) => (
                    <tr key={enq._id} className="hover:bg-slate-50 transition">
                      <td className="px-4 py-4 font-mono text-xs text-slate-500">{enq.enquiryId}</td>
                      <td className="px-4 py-4">
                        <p className="font-semibold text-slate-900">
                          {enq.customerId?.firstName} {enq.customerId?.lastName}
                        </p>
                        <p className="text-xs text-slate-500">{enq.customerId?.email}</p>
                      </td>
                      <td className="px-4 py-4 capitalize text-slate-700">{enq.propertyType}</td>
                      <td className="px-4 py-4 text-slate-600 hidden lg:table-cell">
                        {enq.location?.city}{enq.location?.state ? `, ${enq.location.state}` : ''}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge tone={statusTones[enq.status] || 'slate'}>
                          {enq.status}
                        </StatusBadge>
                        {enq.adminReply?.message && (
                          <span className="ml-2 text-xs text-emerald-600" title={enq.adminReply.message}>&#10003; Replied</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-slate-500 text-xs hidden lg:table-cell">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          {enq.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleApprove(enq._id)}
                                className="rounded-md bg-emerald-50 p-2 text-emerald-700 transition hover:bg-emerald-100"
                                title="Approve"
                              >
                                <FiCheckCircle className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleReject(enq._id)}
                                className="rounded-md bg-rose-50 p-2 text-rose-600 transition hover:bg-rose-100"
                                title="Reject"
                              >
                                <FiXCircle className="h-4 w-4" />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => {
                              setReplyModal({ open: true, enquiry: enq });
                              setReplyMessage(enq.adminReply?.message || '');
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
          </>
        )}
      </Section>

      {/* Reply Modal */}
      {replyModal.open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 p-0 sm:p-4">
          <div className="w-full sm:max-w-lg max-h-[95vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white p-6 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">{t('replyToEnquiry')}</h3>
              <button
                onClick={() => setReplyModal({ open: false, enquiry: null })}
                className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>
            <div className="mb-4 rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Customer</p>
              <p className="font-semibold text-slate-900">
                {replyModal.enquiry?.customerId?.firstName} {replyModal.enquiry?.customerId?.lastName}
              </p>
              <p className="text-xs text-slate-500 mt-1">{replyModal.enquiry?.customerId?.email}</p>
              {replyModal.enquiry?.description && (
                <div className="mt-3 border-t border-slate-200 pt-3">
                  <p className="text-sm text-slate-500">Enquiry Notes</p>
                  <p className="text-sm text-slate-700 mt-1">{replyModal.enquiry.description}</p>
                </div>
              )}
            </div>
            <textarea
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
              placeholder={t('typeYourReply')}
              className="min-h-[120px] w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            />
            <div className="mt-4 flex flex-col sm:flex-row justify-end gap-3">
              <Button variant="secondary" onClick={() => setReplyModal({ open: false, enquiry: null })}>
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
