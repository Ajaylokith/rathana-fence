import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../../store/languageStore';
import { FiCalendar, FiClipboard, FiMapPin, FiPlus, FiSearch } from 'react-icons/fi';
import {
  Button,
  EmptyState,
  PageHeader,
  PageShell,
  Section,
  StatCard,
  StatusBadge,
  TextInput,
} from '../../../components/common/PageShell';
import { useProjectStore } from '../../../store/useProjectStore';

/* ─── Status config ─────────────────────────────────────────────── */
const STATUS_OPTIONS = [
  { value: 'enquiry-submitted',         label: 'Enquiry Submitted',    tone: 'slate'   },
  { value: 'site-inspection-scheduled', label: 'Inspection Scheduled', tone: 'sky'     },
  { value: 'inspection-completed',      label: 'Inspection Done',      tone: 'emerald' },
  { value: 'quotation-generated',       label: 'Quotation Ready',      tone: 'amber'   },
  { value: 'customer-approval',         label: 'Awaiting Approval',    tone: 'amber'   },
  { value: 'installation-in-progress',  label: 'Installing',           tone: 'sky'     },
  { value: 'installation-completed',    label: 'Install Complete',     tone: 'emerald' },
  { value: 'project-closed',            label: 'Closed',               tone: 'slate'   },
];

const toneForStatus = (s) => STATUS_OPTIONS.find((o) => o.value === s)?.tone || 'slate';
const labelForStatus = (s) => STATUS_OPTIONS.find((o) => o.value === s)?.label || s;

export default function MyProjectsPage() {
  const { t } = useTranslation();
  const { myProjects, isLoading, fetchMyProjects } = useProjectStore();
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMyProjects();
  }, [fetchMyProjects]);

  const projectsList = Array.isArray(myProjects) ? myProjects : myProjects?.projects || [];

  const filtered = projectsList.filter((p) => {
    return !search || 
      p.projectName.toLowerCase().includes(search.toLowerCase()) ||
      p.projectId?.toLowerCase().includes(search.toLowerCase());
  });

  const counts = {
    active: projectsList.filter(p => p.status === 'installation-in-progress').length,
    inspections: projectsList.filter(p => p.status === 'site-inspection-scheduled').length,
    total: projectsList.length,
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow={t('customerPortal')}
        title={t('myProjects')}
        description="Follow each project from site inspection through installation and handover."
        actions={
          <Link to="/customer/enquiry">
            <Button icon={FiPlus}>Request project</Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <StatCard label="In progress" value={String(counts.active)} hint="Currently being installed." icon={FiClipboard} tone="emerald" />
        <StatCard label="Site visits" value={String(counts.inspections)} hint="Scheduled visits." icon={FiCalendar} tone="sky" />
        <StatCard label="Total projects" value={String(counts.total)} hint="All time projects." icon={FiMapPin} tone="slate" />
      </div>

      <Section title="Project List">
        <div className="mb-5 grid gap-3 md:grid-cols-[1fr_auto]">
          <TextInput 
            icon={FiSearch} 
            placeholder="Search project by name or ID" 
            aria-label="Search projects" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        {isLoading ? (
          <div className="flex justify-center py-12 text-slate-500">Loading projects...</div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={FiClipboard}
            title="No projects yet"
            description="Start with a new enquiry and your approved work will appear here with progress and schedule details."
            action={
              <Link to="/customer/enquiry">
                <Button icon={FiPlus}>Create enquiry</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid gap-6">
            {filtered.map(project => (
              <div key={project._id} className="rounded-xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{project.projectName}</h3>
                    <div className="flex items-center gap-3 mt-1.5 text-sm text-slate-500">
                      <span>🆔 {project.projectId}</span>
                      {project.location?.city && <span>📍 {project.location.city}</span>}
                      {project.fenceType && <span className="capitalize">🔩 {project.fenceType.replace('-', ' ')}</span>}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <StatusBadge tone={toneForStatus(project.status)}>
                      {labelForStatus(project.status)}
                    </StatusBadge>
                  </div>
                </div>

                {project.description && (
                  <p className="text-sm text-slate-600 mb-5">{project.description}</p>
                )}

                <div className="rounded-lg bg-slate-50 border border-slate-100 p-4 mt-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-slate-900">Installation Progress</span>
                    <span className="text-sm font-bold text-emerald-700">{project.progress || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-emerald-600 h-2.5 rounded-full transition-all duration-1000 ease-out" 
                      style={{ width: `${project.progress || 0}%` }}
                    ></div>
                  </div>
                  {project.progress > 0 && project.progress < 100 && (
                    <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      Work is currently underway at the site.
                    </p>
                  )}
                  {project.progress === 100 && (
                    <p className="text-xs text-emerald-600 mt-2 font-medium flex items-center gap-1.5">
                      ✓ Installation complete
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>
    </PageShell>
  );
}
