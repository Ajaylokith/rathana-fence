import React, { useMemo, useState } from 'react';
import { FiCamera, FiCheckCircle, FiShield, FiUploadCloud, FiZap } from 'react-icons/fi';
import {
  Button,
  PageHeader,
  PageShell,
  Section,
  SelectInput,
  StatusBadge,
} from '../../../components/common/PageShell';

// Simulated AI scoring logic for Rathna Fence
const ALL_FENCE_TYPES = [
  { id: 'metal', name: 'Metal security fence', baseScore: 50 },
  { id: 'chain-link-barbed', name: 'Chain-link with barbed top', baseScore: 50 },
  { id: 'boundary', name: 'Boundary wall fence', baseScore: 50 },
  { id: 'wooden', name: 'Wooden privacy fence', baseScore: 50 },
  { id: 'chain-link', name: 'Standard Chain-link fence', baseScore: 50 },
  { id: 'agricultural', name: 'Agricultural wire fence', baseScore: 50 },
];

function simulateAIRecommendation(priority, siteType, terrain) {
  // Score modifiers based on inputs
  const scored = ALL_FENCE_TYPES.map(fence => {
    let score = fence.baseScore;
    let note = '';

    // Evaluate Priority
    if (priority === 'security') {
      if (fence.id === 'metal') { score += 40; note = 'Best for perimeter protection and long service life.'; }
      if (fence.id === 'chain-link-barbed') { score += 30; note = 'Cost-effective coverage with added security.'; }
      if (fence.id === 'wooden') { score -= 20; }
    } else if (priority === 'privacy') {
      if (fence.id === 'boundary') { score += 42; note = 'Strong privacy and better noise reduction.'; }
      if (fence.id === 'wooden') { score += 35; note = 'Warm residential look with high privacy.'; }
      if (fence.id === 'chain-link') { score -= 30; }
    } else if (priority === 'budget') {
      if (fence.id === 'chain-link') { score += 45; note = 'Fast installation and efficient material use.'; }
      if (fence.id === 'agricultural') { score += 35; note = 'Highly economical for large plots.'; }
      if (fence.id === 'metal') { score -= 30; }
    }

    // Evaluate Site Type
    if (siteType === 'industrial' || siteType === 'commercial') {
      if (fence.id === 'metal') score += 10;
      if (fence.id === 'wooden') score -= 25;
    } else if (siteType === 'agricultural') {
      if (fence.id === 'agricultural') score += 20;
    } else if (siteType === 'residential') {
      if (fence.id === 'wooden' || fence.id === 'boundary') score += 10;
    }

    // Evaluate Terrain
    if (terrain === 'sloped' || terrain === 'rocky') {
      if (fence.id === 'chain-link') { score += 5; note += ' Chain-link easily follows uneven terrain.'; }
      if (fence.id === 'boundary') { score -= 15; note += ' (Note: Concrete boundary walls are harder to build on slopes).'; }
    }

    return { ...fence, score: Math.min(Math.max(score, 10), 99), note };
  });

  // Sort by score descending and take top 2
  scored.sort((a, b) => b.score - a.score);
  
  return scored.slice(0, 2).map(f => ({
    name: f.name,
    match: `${f.score}%`,
    note: f.note || 'A balanced option for your site requirements.'
  }));
}

export default function AIRecommendationPage() {
  const [priority, setPriority] = useState('security');
  const [siteType, setSiteType] = useState('residential');
  const [terrain, setTerrain] = useState('flat');
  const [imageName, setImageName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState(simulateAIRecommendation('security', 'residential', 'flat'));

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate network delay for AI processing
    setTimeout(() => {
      setResults(simulateAIRecommendation(priority, siteType, terrain));
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Customer portal"
        title="AI Fence Recommendation"
        description="Compare fence options using your site type, terrain, and main priority."
        actions={<Button icon={FiZap} onClick={handleGenerate} disabled={isGenerating}>{isGenerating ? 'Analyzing...' : 'Generate recommendation'}</Button>}
      />

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Section title="Site Inputs">
          <div className="grid gap-4">
            <SelectInput label="Main priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="security">Security</option>
              <option value="privacy">Privacy</option>
              <option value="budget">Budget control</option>
            </SelectInput>
            <SelectInput label="Site type" value={siteType} onChange={(e) => setSiteType(e.target.value)}>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
              <option value="agricultural">Agricultural</option>
            </SelectInput>
            <SelectInput label="Terrain" value={terrain} onChange={(e) => setTerrain(e.target.value)}>
              <option value="flat">Flat</option>
              <option value="sloped">Sloped</option>
              <option value="rocky">Rocky</option>
              <option value="soft">Soft soil</option>
            </SelectInput>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50">
              <FiUploadCloud className="mb-3 h-8 w-8 text-emerald-700" />
              <span className="text-sm font-semibold text-slate-900">Add site photo</span>
              <span className="mt-1 text-xs text-slate-500">{imageName || 'Optional image reference'}</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => setImageName(e.target.files?.[0]?.name || '')}
              />
            </label>
            <Button onClick={handleGenerate} className="w-full mt-2" disabled={isGenerating}>
              {isGenerating ? 'AI Engine Running...' : 'Update Recommendations'}
            </Button>
          </div>
        </Section>

        <Section
          title="Recommendation Preview"
          description={`${siteType} site, ${terrain} terrain, ${priority} priority.`}
        >
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 space-y-4">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
              <p className="animate-pulse">Analyzing terrain and security factors...</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {results.map((item, index) => (
                <div key={item.name} className="rounded-lg border border-slate-200 p-5 shadow-sm bg-white animate-fade-in">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <span className="rounded-md bg-emerald-50 p-3 text-emerald-700 ring-1 ring-emerald-100">
                      {index === 0 ? <FiShield className="h-5 w-5" /> : <FiCamera className="h-5 w-5" />}
                    </span>
                    <StatusBadge tone={index === 0 ? 'emerald' : 'sky'}>{item.match} match</StatusBadge>
                  </div>
                  <h3 className="text-lg font-bold text-slate-950">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{item.note}</p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-700">
                    <FiCheckCircle className="h-4 w-4" />
                    Suitable for selected inputs
                  </div>
                </div>
              ))}
            </div>
          )}
        </Section>
      </div>
    </PageShell>
  );
}
