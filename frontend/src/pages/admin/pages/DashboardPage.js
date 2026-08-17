import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../../store/languageStore';
import {
  FiArrowRight,
  FiClipboard,
  FiDollarSign,
  FiFileText,
  FiPlus,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';
import {
  ActionTile,
  Button,
  PageHeader,
  PageShell,
  Section,
  StatCard,
  StatusBadge,
} from '../../../components/common/PageShell';
import { analyticsAPI, enquiryAPI, projectAPI, quotationAPI, invoiceAPI } from '../../../utils/api';

export default function DashboardPage() {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeProjects: 0,
    totalRevenue: 0,
    pendingQuotes: 0,
    pipeline: [
      { label: 'Enquiry',      value: '0', tone: 'bg-emerald-600' },
      { label: 'Inspection',   value: '0', tone: 'bg-sky-600'     },
      { label: 'Quotation',    value: '0', tone: 'bg-amber-500'   },
      { label: 'Installation', value: '0', tone: 'bg-slate-700'   },
    ],
    workQueue: [
      { item: 'Review new enquiries',      owner: 'Sales',       status: 'Ready',   tone: 'emerald' },
      { item: 'Prepare pending quotations',owner: 'Estimations', status: 'Waiting', tone: 'amber'   },
      { item: 'Schedule site visits',      owner: 'Operations',  status: 'Monitor', tone: 'sky'     },
    ],
  });

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [dashRes, enqRes, projRes, quoteRes, invRes] = await Promise.allSettled([
          analyticsAPI.getDashboardStats(),
          enquiryAPI.getAllEnquiries(),
          projectAPI.getAllProjects(),
          quotationAPI.getAllQuotations(),
          invoiceAPI.getAllInvoices(),
        ]);

        const dashData = dashRes.status === 'fulfilled' ? dashRes.value.data : null;
        const enquiries = enqRes.status === 'fulfilled' ? (enqRes.value.data?.enquiries || enqRes.value.data || []) : [];
        const projects = projRes.status === 'fulfilled' ? (projRes.value.data?.projects || projRes.value.data || []) : [];
        const quotations = quoteRes.status === 'fulfilled' ? (quoteRes.value.data?.quotations || quoteRes.value.data || []) : [];
        const invoices = invRes.status === 'fulfilled' ? (invRes.value.data?.invoices || invRes.value.data || []) : [];

        // 1. Total Customers
        const totalCustomers = dashData?.summary?.totalCustomers ?? 0;

        // 2. Active Projects
        const activeProjects = dashData?.summary?.activeProjects ?? 
          (Array.isArray(projects) ? projects.filter(p => ['installation-in-progress', 'site-inspection-scheduled', 'quotation-generated', 'customer-approval'].includes(p.status)).length : 0);

        // 3. Total Revenue
        let revenue = dashData?.summary?.totalRevenue || 0;
        if (!revenue && Array.isArray(invoices) && invoices.length > 0) {
          revenue = invoices.reduce((sum, inv) => sum + (inv.totalAmount || inv.paidAmount || 0), 0);
        }
        if (!revenue && Array.isArray(quotations) && quotations.length > 0) {
          revenue = quotations
            .filter(q => q.status === 'approved')
            .reduce((sum, q) => sum + (q.totalAmount || q.grandTotal || 0), 0);
        }

        // 4. Pending Quotes / Enquiries
        const pendingEnquiries = Array.isArray(enquiries) ? enquiries.filter(e => e.status === 'pending').length : 0;
        const pendingQuotations = Array.isArray(quotations) ? quotations.filter(q => q.status === 'sent' || q.status === 'draft').length : 0;
        const pendingQuotes = pendingEnquiries + pendingQuotations || dashData?.summary?.totalEnquiries || 0;

        // 5. Dynamic Pipeline Stages
        const enquiryCount = Array.isArray(enquiries) ? enquiries.length : 0;
        const inspectionCount = Array.isArray(projects) ? projects.filter(p => p.status === 'site-inspection-scheduled' || p.status === 'inspection-completed').length : 0;
        const quoteCount = Array.isArray(quotations) ? quotations.length : (Array.isArray(projects) ? projects.filter(p => p.status === 'quotation-generated' || p.status === 'customer-approval').length : 0);
        const installCount = Array.isArray(projects) ? projects.filter(p => p.status === 'installation-in-progress' || p.status === 'installation-completed').length : 0;

        // 6. Dynamic Work Queue
        const queueItems = [];
        if (pendingEnquiries > 0) {
          queueItems.push({ item: `Review ${pendingEnquiries} new enquiry request(s)`, owner: 'Sales', status: 'Action Needed', tone: 'emerald' });
        } else {
          queueItems.push({ item: 'Review new enquiries', owner: 'Sales', status: 'Up to date', tone: 'emerald' });
        }
        if (pendingQuotations > 0) {
          queueItems.push({ item: `Prepare ${pendingQuotations} pending quotation(s)`, owner: 'Estimations', status: 'Waiting', tone: 'amber' });
        } else {
          queueItems.push({ item: 'Prepare pending quotations', owner: 'Estimations', status: 'Ready', tone: 'emerald' });
        }
        if (inspectionCount > 0) {
          queueItems.push({ item: `Schedule site visits (${inspectionCount} active)`, owner: 'Operations', status: 'In Progress', tone: 'sky' });
        } else {
          queueItems.push({ item: 'Schedule site visits', owner: 'Operations', status: 'Monitor', tone: 'sky' });
        }

        setStats({
          totalCustomers,
          activeProjects,
          totalRevenue: revenue,
          pendingQuotes,
          pipeline: [
            { label: 'Enquiry',      value: String(enquiryCount), tone: 'bg-emerald-600' },
            { label: 'Inspection',   value: String(inspectionCount), tone: 'bg-sky-600' },
            { label: 'Quotation',    value: String(quoteCount), tone: 'bg-amber-500' },
            { label: 'Installation', value: String(installCount), tone: 'bg-slate-700' },
          ],
          workQueue: queueItems,
        });
      } catch (err) {
        console.error('Failed to load dashboard stats', err);
      }
    }

    loadDashboardData();
  }, []);

  const formattedRevenue = stats.totalRevenue > 0
    ? `Rs. ${stats.totalRevenue.toLocaleString('en-IN')}`
    : 'Rs. 0';

  return (
    <PageShell>
      <PageHeader
        eyebrow={t('adminConsole')}
        title={t('operationsDashboard')}
        description="A live real-time view of customers, project movement, enquiries, and revenue."
        actions={
          <Link to="/admin/enquiries">
            <Button icon={FiPlus}>New enquiry</Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Customers"
          value={String(stats.totalCustomers)}
          hint={stats.totalCustomers === 1 ? '1 registered customer record' : `${stats.totalCustomers} registered customer records`}
          icon={FiUsers}
          tone="sky"
        />
        <StatCard
          label="Active Projects"
          value={String(stats.activeProjects)}
          hint={stats.activeProjects > 0 ? `${stats.activeProjects} active project(s) in pipeline` : 'No installations in progress'}
          icon={FiClipboard}
          tone="emerald"
        />
        <StatCard
          label="Total Revenue"
          value={formattedRevenue}
          hint={stats.totalRevenue > 0 ? 'Calculated from invoice & quote totals' : 'Revenue updates after invoices'}
          icon={FiDollarSign}
          tone="amber"
        />
        <StatCard
          label="Pending Quotes"
          value={String(stats.pendingQuotes)}
          hint={stats.pendingQuotes > 0 ? `${stats.pendingQuotes} quote request(s) awaiting action` : 'No quotes awaiting action'}
          icon={FiFileText}
          tone="slate"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Section
          title="Work Queue"
          description="Priority items the admin team can act on next."
          actions={
            <Link to="/admin/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900">
              View projects <FiArrowRight className="h-4 w-4" />
            </Link>
          }
        >
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Task</th>
                  <th className="px-4 py-3">Owner</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {stats.workQueue.map((task) => (
                  <tr key={task.item}>
                    <td className="px-4 py-4 font-semibold text-slate-900">{task.item}</td>
                    <td className="px-4 py-4 text-slate-500">{task.owner}</td>
                    <td className="px-4 py-4">
                      <StatusBadge tone={task.tone}>{task.status}</StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Project Pipeline" description="Current live count by operating stage.">
          <div className="space-y-4">
            {stats.pipeline.map((stage) => (
              <div key={stage.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-700">{stage.label}</span>
                  <span className="font-bold text-slate-900">{stage.value}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${stage.tone}`}
                    style={{ width: `${Math.max(5, Math.min(100, (Number(stage.value) || 0) * 20))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ActionTile
          icon={FiUsers}
          title="Customer records"
          description="Search and maintain customer contact details and project history."
          action={
            <Link to="/admin/customers" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">
              Open customers
            </Link>
          }
        />
        <ActionTile
          icon={FiTrendingUp}
          title="Manage quotes"
          description="Review customer enquiries, approve or reply to quote requests."
          action={
            <Link to="/admin/enquiries" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">
              Manage quotes
            </Link>
          }
        />
      </div>
    </PageShell>
  );
}
