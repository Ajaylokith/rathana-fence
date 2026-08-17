import React, { useState } from 'react';
import { FiAlertTriangle, FiCheckCircle, FiDollarSign, FiEdit2, FiRefreshCw, FiSave, FiSliders } from 'react-icons/fi';
import toast from 'react-hot-toast';
import {
  Button,
  PageHeader,
  PageShell,
  Section,
  StatCard,
  TextInput,
} from '../../../components/common/PageShell';
import { useCostRatesStore } from '../../../store/costRatesStore';

const formatMoney = (value) => `Rs. ${Math.round(value).toLocaleString('en-IN')}`;

const FENCE_TYPE_LABELS = {
  'chain-link': 'Chain-link',
  metal: 'Metal Security',
  boundary: 'Boundary Wall Fence',
  wooden: 'Wooden Privacy',
  agricultural: 'Agricultural',
};

function RateRow({ fenceType, label, rate, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draftValue, setDraftValue] = useState(String(rate));

  const handleSave = () => {
    const num = Number(draftValue);
    if (isNaN(num) || num <= 0) {
      toast.error('Please enter a valid positive number');
      return;
    }
    onSave(fenceType, num);
    setEditing(false);
    toast.success(`${label} rate updated to Rs. ${num.toLocaleString('en-IN')}/ft`);
  };

  const handleCancel = () => {
    setDraftValue(String(rate));
    setEditing(false);
  };

  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-4 last:border-0 last:pb-0 first:pt-0 gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <span className="rounded-md bg-emerald-50 p-2 text-emerald-700 ring-1 ring-emerald-100 shrink-0">
          <FiDollarSign className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900">{label}</p>
          <p className="text-xs text-slate-500">Rate per linear foot</p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {editing ? (
          <>
            <div className="flex items-center gap-1.5">
              <span className="text-sm text-slate-500 font-medium">Rs.</span>
              <input
                type="number"
                min="1"
                step="10"
                value={draftValue}
                onChange={(e) => setDraftValue(e.target.value)}
                className="w-28 h-9 rounded-md border border-emerald-400 px-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                autoFocus
                onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') handleCancel(); }}
              />
              <span className="text-xs text-slate-400">/ft</span>
            </div>
            <button
              onClick={handleSave}
              className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition flex items-center gap-1"
            >
              <FiSave className="h-3 w-3" /> Save
            </button>
            <button
              onClick={handleCancel}
              className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <span className="text-base font-bold text-slate-900">{formatMoney(rate)}<span className="text-xs font-medium text-slate-400">/ft</span></span>
            <button
              onClick={() => { setDraftValue(String(rate)); setEditing(true); }}
              className="rounded-md bg-slate-50 p-2 text-slate-500 ring-1 ring-slate-200 hover:bg-slate-100 hover:text-emerald-700 transition"
              title={`Edit ${label} rate`}
            >
              <FiEdit2 className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function NumericSettingRow({ label, description, value, unit, min, max, step = 1, onSave, icon: Icon = FiSliders }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(value));

  const handleSave = () => {
    const num = Number(draft);
    if (isNaN(num) || num < min) {
      toast.error(`Value must be at least ${min}`);
      return;
    }
    onSave(num);
    setEditing(false);
    toast.success(`${label} updated`);
  };

  const handleCancel = () => { setDraft(String(value)); setEditing(false); };

  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-4 last:border-0 last:pb-0 first:pt-0 gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <span className="rounded-md bg-sky-50 p-2 text-sky-700 ring-1 ring-sky-100 shrink-0">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900">{label}</p>
          <p className="text-xs text-slate-500">{description}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {editing ? (
          <>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={min}
                max={max}
                step={step}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-24 h-9 rounded-md border border-sky-400 px-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-200"
                autoFocus
                onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') handleCancel(); }}
              />
              <span className="text-xs text-slate-400">{unit}</span>
            </div>
            <button
              onClick={handleSave}
              className="rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 transition flex items-center gap-1"
            >
              <FiSave className="h-3 w-3" /> Save
            </button>
            <button
              onClick={handleCancel}
              className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <span className="text-base font-bold text-slate-900">{unit.startsWith('Rs') ? formatMoney(value) : `${value}${unit}`}</span>
            <button
              onClick={() => { setDraft(String(value)); setEditing(true); }}
              className="rounded-md bg-slate-50 p-2 text-slate-500 ring-1 ring-slate-200 hover:bg-slate-100 hover:text-sky-700 transition"
              title={`Edit ${label}`}
            >
              <FiEdit2 className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function CostSettingsPage() {
  const {
    materialRates,
    gateRate,
    labourPct,
    transportMin,
    transportPct,
    contingencyPct,
    updateMaterialRate,
    updateGateRate,
    updateLabourPct,
    updateTransportMin,
    updateTransportPct,
    updateContingencyPct,
    resetToDefaults,
  } = useCostRatesStore();

  const [confirmReset, setConfirmReset] = useState(false);

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    resetToDefaults();
    setConfirmReset(false);
    toast.success('All rates reset to factory defaults');
  };

  const totalRates = Object.values(materialRates).reduce((a, b) => a + b, 0);
  const avgRate = Math.round(totalRates / Object.keys(materialRates).length);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Admin Console"
        title="Cost Estimator Settings"
        description="Edit the material rates and cost factors used by the Smart Cost Estimator. Changes take effect immediately for all users."
        actions={
          <Button
            icon={confirmReset ? FiAlertTriangle : FiRefreshCw}
            variant={confirmReset ? 'danger' : 'secondary'}
            onClick={handleReset}
          >
            {confirmReset ? 'Click again to confirm reset' : 'Reset to defaults'}
          </Button>
        }
      />

      {/* Summary stats */}
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <StatCard
          label="Avg. Material Rate"
          value={formatMoney(avgRate)}
          hint="Average rate across all fence types per foot."
          icon={FiDollarSign}
          tone="emerald"
        />
        <StatCard
          label="Gate Rate"
          value={formatMoney(gateRate)}
          hint="Cost per gate installation."
          icon={FiSliders}
          tone="sky"
        />
        <StatCard
          label="Labour Overhead"
          value={`${labourPct}%`}
          hint="Labour as a percentage of material cost."
          icon={FiSliders}
          tone="amber"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Material Rates */}
        <Section
          title="Material Rates (Rs. per foot)"
          description="Click the pencil icon on any rate to edit it inline. Press Enter to save or Escape to cancel."
        >
          <div>
            {Object.entries(FENCE_TYPE_LABELS).map(([key, label]) => (
              <RateRow
                key={key}
                fenceType={key}
                label={label}
                rate={materialRates[key]}
                onSave={updateMaterialRate}
              />
            ))}
          </div>
        </Section>

        {/* Other Cost Factors */}
        <Section
          title="Cost Factors"
          description="Additional charges applied on top of material cost when computing the estimate."
        >
          <div>
            <NumericSettingRow
              label="Gate Installation Rate"
              description="Fixed cost per gate"
              value={gateRate}
              unit="Rs. per gate"
              min={1000}
              step={500}
              onSave={updateGateRate}
              icon={FiDollarSign}
            />
            <NumericSettingRow
              label="Labour Percentage"
              description="Labour cost as % of material cost"
              value={labourPct}
              unit="%"
              min={1}
              max={50}
              step={1}
              onSave={updateLabourPct}
            />
            <NumericSettingRow
              label="Minimum Transport Cost"
              description="Floor value for transport/logistics"
              value={transportMin}
              unit="Rs. minimum"
              min={500}
              step={500}
              onSave={updateTransportMin}
              icon={FiDollarSign}
            />
            <NumericSettingRow
              label="Transport Percentage"
              description="Transport as % of material cost"
              value={transportPct}
              unit="%"
              min={1}
              max={20}
              step={1}
              onSave={updateTransportPct}
            />
            <NumericSettingRow
              label="Contingency Percentage"
              description="Buffer added on top of all other costs"
              value={contingencyPct}
              unit="%"
              min={1}
              max={25}
              step={1}
              onSave={updateContingencyPct}
            />
          </div>
        </Section>
      </div>

      {/* Live Preview */}
      <Section
        title="Live Estimate Preview"
        description="This is how a sample quote (120 ft chain-link, 6ft height, flat terrain, 1 gate) looks with the current rates."
        className="mt-6"
      >
        <PreviewTable />
      </Section>

      {/* Info notice */}
      <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <FiCheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-amber-600" />
        <p>
          All rate changes are saved automatically to local storage and take effect immediately.
          The customer-facing Cost Estimator will reflect your changes in real time.
        </p>
      </div>
    </PageShell>
  );
}

function PreviewTable() {
  const { computeEstimate, materialRates } = useCostRatesStore();
  const sample = { fenceType: 'chain-link', length: 120, height: 6, gates: 1, terrain: 'flat' };
  const est = computeEstimate(sample);
  const rows = [
    ['Materials (120 ft × Rs. ' + materialRates['chain-link'].toLocaleString('en-IN') + '/ft)', est.material],
    ['Gates (1 gate)', est.gates],
    ['Labour', est.labour],
    ['Transport', est.transport],
    ['Contingency', est.contingency],
  ];

  return (
    <div>
      <div className="space-y-3">
        {rows.map(([label, val]) => (
          <div key={label} className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm last:border-0 last:pb-0">
            <span className="font-medium text-slate-600">{label}</span>
            <span className="font-bold text-slate-950">{`Rs. ${Math.round(val).toLocaleString('en-IN')}`}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-md bg-emerald-50 px-4 py-3 flex items-center justify-between ring-1 ring-emerald-200">
        <span className="text-sm font-semibold text-emerald-800">Estimated Total</span>
        <span className="text-lg font-black text-emerald-900">{`Rs. ${Math.round(est.total).toLocaleString('en-IN')}`}</span>
      </div>
    </div>
  );
}
