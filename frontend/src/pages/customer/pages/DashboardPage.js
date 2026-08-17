import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiClipboard, FiDollarSign, FiFileText, FiPlus, FiTool, FiZap } from 'react-icons/fi';
import {
  ActionTile,
  Button,
  PageHeader,
  PageShell,
  Section,
  StatCard,
  StatusBadge,
} from '../../../components/common/PageShell';
import { useAuthStore } from '../../../store/authStore';

const nextSteps = [
  { label: 'Share site details', status: 'Start', tone: 'emerald' },
  { label: 'Review quotation', status: 'Waiting', tone: 'slate' },
  { label: 'Confirm installation', status: 'Later', tone: 'sky' },
];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const firstName = user?.firstName || 'there';

  return (
    <PageShell>
      <PageHeader
        eyebrow="Customer portal"
        title={`Welcome, ${firstName}`}
        description="Track your fence enquiry, project progress, quotations, and estimates in one place."
        actions={
          <Link to="/customer/enquiry">
            <Button icon={FiPlus}>New enquiry</Button>
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Active Projects" value="0" hint="No active installations." icon={FiClipboard} tone="emerald" />
        <StatCard label="Pending Quotations" value="0" hint="No quotes awaiting approval." icon={FiDollarSign} tone="amber" />
        <StatCard label="Completed Projects" value="0" hint="Finished jobs appear here." icon={FiTool} tone="sky" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Section title="Next Steps" description="A simple view of where your request can move next.">
          <div className="space-y-3">
            {nextSteps.map((step) => (
              <div key={step.label} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-4">
                <span className="font-semibold text-slate-900">{step.label}</span>
                <StatusBadge tone={step.tone}>{step.status}</StatusBadge>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Quick Actions">
          <div className="grid gap-4 md:grid-cols-2">
            <ActionTile
              icon={FiFileText}
              title="Create enquiry"
              description="Send your site location, dimensions, and preferred fence type."
              action={
                <Link to="/customer/enquiry" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900">
                  Start request <FiArrowRight className="h-4 w-4" />
                </Link>
              }
            />
            <ActionTile
              icon={FiZap}
              title="Get recommendation"
              description="Compare fence options based on site conditions and priorities."
              action={
                <Link to="/customer/ai-recommendation" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900">
                  Open tool <FiArrowRight className="h-4 w-4" />
                </Link>
              }
            />
          </div>
        </Section>
      </div>
    </PageShell>
  );
}
