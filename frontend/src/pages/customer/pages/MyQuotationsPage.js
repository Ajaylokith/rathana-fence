import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiDollarSign, FiDownload, FiFileText, FiMessageSquare, FiPlus } from 'react-icons/fi';
import {
  Button,
  EmptyState,
  PageHeader,
  PageShell,
  Section,
  StatCard,
  StatusBadge,
} from '../../../components/common/PageShell';
import { useQuotationStore } from '../../../store/useQuotationStore';
import { useTranslation } from '../../../store/languageStore';

const statusTones = {
  draft: 'slate',
  sent: 'sky',
  viewed: 'amber',
  approved: 'emerald',
  rejected: 'rose',
  expired: 'slate',
};

export default function MyQuotationsPage() {
  const { t } = useTranslation();
  const { myQuotations: quotations, loading, fetchMyQuotations, approveQuotation } = useQuotationStore();

  useEffect(() => {
    fetchMyQuotations();
  }, [fetchMyQuotations]);

  const counts = {
    pending: quotations.filter((q) => ['draft', 'sent', 'viewed'].includes(q.status)).length,
    approved: quotations.filter((q) => q.status === 'approved').length,
    totalValue: quotations.reduce((sum, q) => sum + (q.costBreakdown?.totalCost || 0), 0),
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow={t('customerPortal')}
        title={t('myQuotationsTitle')}
        description="View submitted estimates, approval status, and downloadable quotation documents."
        actions={<Button icon={FiDownload} variant="secondary">Download all</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t('pendingReview')} value={String(counts.pending)} hint="Quotes pending approval." icon={FiFileText} tone="amber" />
        <StatCard label={t('approved')} value={String(counts.approved)} hint="Approved quotes." icon={FiCheckCircle} tone="emerald" />
        <StatCard label={t('totalQuoted')} value={`Rs. ${counts.totalValue.toLocaleString()}`} hint="Total estimated cost." icon={FiDollarSign} tone="sky" />
      </div>

      <Section title={t('quotationDocuments')} className="mt-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600" />
          </div>
        ) : quotations.length === 0 ? (
          <EmptyState
            icon={FiFileText}
            title={t('noQuotations')}
            description="Once Rathna Fence prepares an estimate, it will appear here for review and approval."
            action={
              <Link to="/customer/enquiry">
                <Button icon={FiPlus}>{t('requestQuote')}</Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-4">
            {quotations.map((qt) => (
              <div key={qt._id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs text-slate-500">{qt.quotationId}</span>
                      <StatusBadge tone={statusTones[qt.status] || 'slate'}>{qt.status}</StatusBadge>
                    </div>
                    <p className="mt-2 text-lg font-bold text-slate-900">
                      Rs. {(qt.costBreakdown?.totalCost || 0).toLocaleString()}
                    </p>
                    {qt.projectId?.projectName && (
                      <p className="mt-1 text-sm text-slate-500">Project: {qt.projectId.projectName}</p>
                    )}
                    {qt.validTill && (
                      <p className="mt-1 text-xs text-slate-400">Valid till: {new Date(qt.validTill).toLocaleDateString()}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {qt.status === 'sent' && (
                      <Button
                        variant="primary"
                        icon={FiCheckCircle}
                        onClick={async () => {
                          try {
                            await approveQuotation(qt._id);
                            toast.success('Quotation approved');
                          } catch (err) { toast.error('Failed to approve'); }
                        }}
                      >
                        Approve
                      </Button>
                    )}
                  </div>
                </div>

                {/* Admin Reply Section */}
                {qt.adminReply?.message && (
                  <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FiMessageSquare className="h-4 w-4 text-emerald-700" />
                      <span className="text-sm font-semibold text-emerald-800">{t('adminReply')}</span>
                      {qt.adminReply.repliedAt && (
                        <span className="text-xs text-emerald-600">
                          {new Date(qt.adminReply.repliedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-emerald-900 leading-relaxed">{qt.adminReply.message}</p>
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
