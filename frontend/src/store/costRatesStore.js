import { create } from 'zustand';

/**
 * Default material rates (Rs. per foot).
 * Admin can edit these; changes persist in localStorage.
 */
const DEFAULT_RATES = {
  'chain-link': 650,
  metal: 1100,
  boundary: 1800,
  wooden: 1400,
  agricultural: 420,
};

const DEFAULT_GATE_RATE = 18000; // Rs. per gate
const DEFAULT_LABOUR_PCT = 18;   // % of material cost
const DEFAULT_TRANSPORT_MIN = 4500; // Rs. minimum transport
const DEFAULT_TRANSPORT_PCT = 4;    // % of material cost
const DEFAULT_CONTINGENCY_PCT = 8;  // % of subtotal

const STORAGE_KEY = 'rathna_cost_rates';

function loadRates() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (_) { /* ignore */ }
  return null;
}

function saveRates(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) { /* ignore */ }
}

const saved = loadRates();

export const useCostRatesStore = create((set, get) => ({
  materialRates: saved?.materialRates || { ...DEFAULT_RATES },
  gateRate: saved?.gateRate ?? DEFAULT_GATE_RATE,
  labourPct: saved?.labourPct ?? DEFAULT_LABOUR_PCT,
  transportMin: saved?.transportMin ?? DEFAULT_TRANSPORT_MIN,
  transportPct: saved?.transportPct ?? DEFAULT_TRANSPORT_PCT,
  contingencyPct: saved?.contingencyPct ?? DEFAULT_CONTINGENCY_PCT,

  updateMaterialRate: (type, value) => {
    const next = { ...get().materialRates, [type]: Number(value) };
    set({ materialRates: next });
    saveRates({ ...get(), materialRates: next });
  },

  updateGateRate: (value) => {
    const next = { gateRate: Number(value) };
    set(next);
    saveRates({ ...get(), ...next });
  },

  updateLabourPct: (value) => {
    const next = { labourPct: Number(value) };
    set(next);
    saveRates({ ...get(), ...next });
  },

  updateTransportMin: (value) => {
    const next = { transportMin: Number(value) };
    set(next);
    saveRates({ ...get(), ...next });
  },

  updateTransportPct: (value) => {
    const next = { transportPct: Number(value) };
    set(next);
    saveRates({ ...get(), ...next });
  },

  updateContingencyPct: (value) => {
    const next = { contingencyPct: Number(value) };
    set(next);
    saveRates({ ...get(), ...next });
  },

  resetToDefaults: () => {
    const defaults = {
      materialRates: { ...DEFAULT_RATES },
      gateRate: DEFAULT_GATE_RATE,
      labourPct: DEFAULT_LABOUR_PCT,
      transportMin: DEFAULT_TRANSPORT_MIN,
      transportPct: DEFAULT_TRANSPORT_PCT,
      contingencyPct: DEFAULT_CONTINGENCY_PCT,
    };
    set(defaults);
    saveRates(defaults);
  },

  /** Helper: compute estimate from inputs */
  computeEstimate: (formData) => {
    const { materialRates, gateRate, labourPct, transportMin, transportPct, contingencyPct } = get();
    const rate = materialRates[formData.fenceType] || 0;
    const heightMultiplier = Number(formData.height) > 6 ? 1.18 : 1;
    const terrainMultiplier =
      formData.terrain === 'sloped' ? 1.14 : formData.terrain === 'rocky' ? 1.22 : 1;
    const base = Number(formData.length) * rate * heightMultiplier * terrainMultiplier;
    const gates = Number(formData.gates || 0) * gateRate;
    const labour = base * (labourPct / 100);
    const transport = Math.max(transportMin, base * (transportPct / 100));
    const contingency = (base + gates + labour + transport) * (contingencyPct / 100);
    return { material: base, gates, labour, transport, contingency, total: base + gates + labour + transport + contingency };
  },
}));
