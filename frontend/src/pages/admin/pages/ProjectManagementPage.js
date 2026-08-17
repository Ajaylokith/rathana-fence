import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  FiCheckSquare,
  FiClipboard,
  FiClock,
  FiEdit2,
  FiSearch,
  FiX,
  FiAlertCircle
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
import { useProjectStore } from '../../../store/useProjectStore';

/* ─── Status config ─────────────────────────────────────────────── */
const STATUS_OPTIONS = [
  { value: 'enquiry-submitted',         label: 'Enquiry Submitted',    tone: 'slate'   },
  { value: 'site-inspection-scheduled', label: 'Inspection Scheduled', tone: 'sky'     },
  { value: 'inspection-completed',      label: 'Inspection Done',      tone: 'emerald' },
  { value: 'quotation-generated',       label: 'Quoted',               tone: 'amber'   },
  { value: 'customer-approval',         label: 'Customer Approval',    tone: 'amber'   },
  { value: 'installation-in-progress',  label: 'Installing',           tone: 'sky'     },
  { value: 'installation-completed',    label: 'Install Complete',     tone: 'emerald' },
  { value: 'project-closed',            label: 'Closed',               tone: 'slate'   },
];

const toneForStatus = (s) => STATUS_OPTIONS.find((o) => o.value === s)?.tone || 'slate';
const labelForStatus = (s) => STATUS_OPTIONS.find((o) => o.value === s)?.label || s;

/* ─── Project Modal ──────────────────────────────────────────────── */
function ProjectModal({ project, onClose, onSave }) {
  const [status, setStatus] = useState(project.status);
  const [progress, setProgress] = useState(project.progress || 0);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(project._id, status, Number(progress), notes);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4">
      <div className="w-full sm:max-w-md max-h-[96vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#123524] px-5 py-4 rounded-t-2xl sm:rounded-t-xl">
          <div>
            <h2 className="text-base font-bold text-white">Update Project</h2>
            <p className="text-xs text-emerald-100/70 mt-0.5">{project.projectName}</p>
          </div>
          <button onClick={onClose} className="rounded-md p-1.5 text-emerald-100/70 hover:bg-white/10 hover:text-white transition">
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 mb-3 flex items-center gap-1.5">
              <FiAlertCircle className="h-3.5 w-3.5" />
              Update Status & Progress
            </p>
            <div className="space-y-4">
              <SelectInput label="Project Status" value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </SelectInput>
              
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">Installation Progress</label>
                  <span className="text-sm font-semibold text-slate-900">{progress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={progress}
                  onChange={(e) => setProgress(e.target.value)}
                  className="w-full accent-emerald-700"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1">Status Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional notes for this update..."
                  className="min-h-[80px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-1 border-t border-slate-100">
            <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit" icon={FiEdit2}>Save Updates</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Project Card ───────────────────────────────────────────────── */
function ProjectCard({ project, onEdit }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <p className="font-semibold text-slate-900 truncate">{project.projectName}</p>
          <p className="text-xs text-slate-500">
            {project.customerId?.firstName} {project.customerId?.lastName}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <StatusBadge tone={toneForStatus(project.status)}>
            {labelForStatus(project.status)}
          </StatusBadge>
          <button
            onClick={() => onEdit(project)}
            className="rounded-md bg-slate-50 p-1.5 text-slate-500 ring-1 ring-slate-200 hover:bg-emerald-50 hover:text-emerald-700 transition"
            title="Update project"
          >
            <FiEdit2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 mb-3">
        {project.fenceType && <span className="capitalize">🔩 {project.fenceType.replace('-', ' ')}</span>}
        {project.location?.city && <span>📍 {project.location.city}</span>}
        <span>🆔 {project.projectId}</span>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
          <span>Progress</span>
          <span>{project.progress || 0}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-1.5">
          <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${project.progress || 0}%` }}></div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────────────────────── */
export default function ProjectManagementPage() {
  const { projects, isLoading, fetchAllProjects, updateProjectStatus, updateProjectProgress } = useProjectStore();
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modal, setModal] = useState({ open: false, project: null });

  useEffect(() => {
    fetchAllProjects();
  }, [fetchAllProjects]);

  const openEdit = (project) => setModal({ open: true, project });
  const closeModal = () => setModal({ open: false, project: null });

  const handleSave = async (id, status, progress, notes) => {
    try {
      if (modal.project.status !== status) {
        await updateProjectStatus(id, status, notes);
      }
      if (modal.project.progress !== progress) {
        await updateProjectProgress(id, progress);
      }
      toast.success('Project updated successfully');
      closeModal();
    } catch (error) {
      toast.error('Failed to update project');
    }
  };

  const filtered = (projects?.projects || projects || []).filter((p) => {
    const matchSearch = !search || 
      p.projectName.toLowerCase().includes(search.toLowerCase()) ||
      p.projectId?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const counts = {
    active:    (projects?.projects || projects || []).filter((p) => p.status === 'installation-in-progress').length,
    siteVisit: (projects?.projects || projects || []).filter((p) => p.status === 'site-inspection-scheduled').length,
    pending:   (projects?.projects || projects || []).filter((p) => p.status === 'enquiry-submitted').length,
    completed: (projects?.projects || projects || []).filter((p) => p.status === 'project-closed' || p.status === 'installation-completed').length,
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Admin"
        title="Project Management"
        description="Track active projects, schedule site visits, and update installation progress."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard label="Installing" value={String(counts.active)} hint="Currently being installed." icon={FiClipboard} tone="emerald" />
        <StatCard label="Inspections" value={String(counts.siteVisit)} hint="Scheduled visits." icon={FiClock} tone="sky" />
        <StatCard label="New Projects" value={String(counts.pending)} hint="Awaiting review." icon={FiAlertCircle} tone="amber" />
        <StatCard label="Completed" value={String(counts.completed)} hint="Successfully delivered." icon={FiCheckSquare} tone="slate" />
      </div>

      <Section title="Project List">
        <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_200px]">
          <TextInput
            icon={FiSearch}
            placeholder="Search by project name or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <SelectInput
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </SelectInput>
        </div>

        {isLoading ? (
           <div className="flex justify-center py-12 text-slate-500">Loading projects...</div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={FiClipboard}
            title="No projects found"
            description="Projects are automatically generated when enquiries are approved."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard key={project._id} project={project} onEdit={openEdit} />
            ))}
          </div>
        )}
      </Section>

      {modal.open && (
        <ProjectModal project={modal.project} onClose={closeModal} onSave={handleSave} />
      )}
    </PageShell>
  );
}
