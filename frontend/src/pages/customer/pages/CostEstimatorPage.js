import React, { useMemo, useState } from 'react';
import { FiDownload, FiDollarSign, FiInfo, FiLock, FiSliders } from 'react-icons/fi';
import toast from 'react-hot-toast';
import {
  Button,
  PageHeader,
  PageShell,
  Section,
  SelectInput,
  StatCard,
  TextInput,
} from '../../../components/common/PageShell';
import { useCostRatesStore } from '../../../store/costRatesStore';

const formatMoney = (value) => `Rs. ${Math.round(value).toLocaleString('en-IN')}`;

export default function CostEstimatorPage() {
  const { materialRates, computeEstimate } = useCostRatesStore();

  const [formData, setFormData] = useState({
    fenceType: 'chain-link',
    length: 120,
    height: 6,
    gates: 1,
    terrain: 'flat',
  });

  const estimate = useMemo(() => computeEstimate(formData), [formData, computeEstimate]);

  const handleChange = (e) => {
    setFormData((current) => ({ ...current, [e.target.name]: e.target.value }));
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Customer portal"
        title="Smart Cost Estimator"
        description="Adjust the key project inputs to preview a practical budget range before requesting a formal quotation."
        actions={<Button icon={FiDownload} variant="secondary" onClick={() => toast.success('Estimate saved to your device')}>Save estimate</Button>}
      />

      {/* Admin-rate notice */}
      <div className="mb-5 flex items-start gap-3 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-800">
        <FiLock className="h-4 w-4 mt-0.5 shrink-0 text-sky-600" />
        <p>
          Material rates are set by the <strong>admin</strong> and cannot be changed here.
          The estimate below reflects the latest rates configured by the Rathna Fence team.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Section title="Project Inputs" description="These values are used only for the instant estimate.">
          <div className="space-y-5">
            <SelectInput label="Fence type" name="fenceType" value={formData.fenceType} onChange={handleChange}>
              <option value="chain-link">Chain-link</option>
              <option value="metal">Metal security</option>
              <option value="boundary">Boundary wall fence</option>
              <option value="wooden">Wooden privacy</option>
              <option value="agricultural">Agricultural</option>
            </SelectInput>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700" htmlFor="length">
                  Fence length
                </label>
                <span className="text-sm font-semibold text-slate-900">{formData.length} ft</span>
              </div>
              <input
                id="length"
                type="range"
                name="length"
                min="20"
                max="1000"
                step="10"
                value={formData.length}
                onChange={handleChange}
                className="w-full accent-emerald-700"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700" htmlFor="height">
                  Fence height
                </label>
                <span className="text-sm font-semibold text-slate-900">{formData.height} ft</span>
              </div>
              <input
                id="height"
                type="range"
                name="height"
                min="3"
                max="12"
                step="1"
                value={formData.height}
                onChange={handleChange}
                className="w-full accent-emerald-700"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput
                label="Gates"
                type="number"
                min="0"
                name="gates"
                value={formData.gates}
                onChange={handleChange}
              />
              <SelectInput label="Terrain" name="terrain" value={formData.terrain} onChange={handleChange}>
                <option value="flat">Flat</option>
                <option value="sloped">Sloped</option>
                <option value="rocky">Rocky</option>
              </SelectInput>
            </div>
          </div>
        </Section>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard label="Estimated total" value={formatMoney(estimate.total)} hint="Indicative project budget." icon={FiDollarSign} tone="emerald" />
            <StatCard label="Rate basis" value={formatMoney(materialRates[formData.fenceType])} hint="Approximate material rate per foot." icon={FiSliders} tone="sky" />
          </div>

          <Section title="Cost Breakdown">
            <div className="space-y-3">
              {[
                ['Materials', estimate.material],
                ['Gates', estimate.gates],
                ['Labour', estimate.labour],
                ['Transport', estimate.transport],
                ['Contingency', estimate.contingency],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm last:border-0 last:pb-0">
                  <span className="font-medium text-slate-600">{label}</span>
                  <span className="font-bold text-slate-950">{formatMoney(value)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-md bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800 ring-1 ring-amber-200">
              <FiInfo className="mr-2 inline h-4 w-4" />
              Final pricing depends on site inspection, exact material choice, and installation access.
            </div>
          </Section>
        </div>
      </div>
    </PageShell>
  );
}
