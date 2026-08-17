import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiFileText, FiMessageSquare, FiPlus } from 'react-icons/fi';
import {
  Button,
  EmptyState,
  PageHeader,
  PageShell,
  Section,
  StatCard,
  StatusBadge,
} from '../../../components/common/PageShell';
import { enquiryAPI } from '../../../utils/api';
import { useTranslation } from '../../../store/languageStore';

const statusTones = {
  pending: 'amber',
  approved: 'emerald',
  rejected: 'rose',
  converted: 'sky',
};

export default function MyEnquiriesPage() {
  const { t } = useTranslation();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const response = await enquiryAPI.getMyEnquiries();
        setEnquiries(response.data || []);
      } catch (error) {
        toast.error('Failed to load enquiries');
      } finally {
        setLoading(false);
      }
    };
    fetchEnquiries();
  }, []);

  const counts = {
    total: enquiries.length,
    pending: enquiries.filter((e) => e.status === 'pending').length,
    approved: enquiries.filter((e) => e.status === 'approved').length,
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow={t('customerPortal')}
        title={t('myEnquiries')}
        description="Track the status of your fence enquiries and view admin responses."
        actions={
          <Link to="/customer/enquiry">
            <Button icon={FiPlus}>{t('newEnquiry')}</Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Enquiries" value={String(counts.total)} hint="All your enquiries." icon={FiFileText} tone="sky" />
        <StatCard label={t('pending')} value={String(counts.pending)} hint="Awaiting admin review." icon={FiFileText} tone="amber" />
        <StatCard label={t('approved')} value={String(counts.approved)} hint="Approved by admin." icon={FiFileText} tone="emerald" />
      </div>

      <Section title={t('enquiryList')} className="mt-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600" />
          </div>
        ) : enquiries.length === 0 ? (
          <EmptyState
            icon={FiFileText}
            title="No enquiries yet"
            description="Submit your first fence enquiry and track its progress here."
            action={
              <Link to="/customer/enquiry">
                <Button icon={FiPlus}>{t('newEnquiry')}</Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-4">
            {enquiries.map((enq) => (
              <div key={enq._id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs text-slate-500">{enq.enquiryId}</span>
                      <StatusBadge tone={statusTones[enq.status] || 'slate'}>{enq.status}</StatusBadge>
                    </div>
                    <p className="mt-2 font-semibold text-slate-900 capitalize">{enq.propertyType} &mdash; {enq.fenceTypes?.join(', ')}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {enq.location?.address}{enq.location?.city ? `, ${enq.location.city}` : ''}
                      {enq.location?.state ? `, ${enq.location.state}` : ''}
                    </p>
                    {enq.description && (
                      <p className="mt-2 text-sm text-slate-600 line-clamp-2">{enq.description}</p>
                    )}
                    <p className="mt-2 text-xs text-slate-400">
                      Submitted: {new Date(enq.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {enq.budget?.max > 0 && (
                    <div className="text-right shrink-0">
                      <p className="text-sm text-slate-500">Budget</p>
                      <p className="font-semibold text-slate-900">
                        Rs. {enq.budget.min?.toLocaleString()} &mdash; Rs. {enq.budget.max?.toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>

                {/* Admin Reply Section */}
                {enq.adminReply?.message && (
                  <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FiMessageSquare className="h-4 w-4 text-emerald-700" />
                      <span className="text-sm font-semibold text-emerald-800">{t('adminReply')}</span>
                      {enq.adminReply.repliedAt && (
                        <span className="text-xs text-emerald-600">
                          {new Date(enq.adminReply.repliedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-emerald-900 leading-relaxed">{enq.adminReply.message}</p>
                  </div>
                )}

                {/* Rejection reason */}
                {enq.status === 'rejected' && enq.rejectionReason && (
                  <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-4">
                    <p className="text-sm font-semibold text-rose-800">Rejection Reason</p>
                    <p className="text-sm text-rose-700 mt-1">{enq.rejectionReason}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Section>
    </PageShell>
  );
}
