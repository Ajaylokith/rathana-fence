const calculateFenceCost = (perimeter, height, fenceType, materialCost) => {
  const fenceTypeMultipliers = {
    'chain-link': 1,
    agricultural: 0.8,
    boundary: 0.9,
    security: 1.5,
    wooden: 1.3,
    vinyl: 1.8,
    metal: 1.6,
  };

  const multiplier = fenceTypeMultipliers[fenceType] || 1;
  const area = (perimeter * height) / 1000; // Convert to appropriate unit
  const totalMaterialCost = area * materialCost * multiplier;

  return totalMaterialCost;
};

const estimateProjectCost = (projectDetails, rates) => {
  const { perimeter, height, fenceType } = projectDetails;
  const { materialCostPerUnit, labourCostPerSqft, transportationRate } = rates;

  // Calculate material cost
  const materialCost = calculateFenceCost(
    perimeter,
    height,
    fenceType,
    materialCostPerUnit
  );

  // Calculate labour cost
  const area = (perimeter * height) / 1000;
  const labourCost = area * labourCostPerSqft;

  // Calculate transportation cost
  const transportationCost = (materialCost + labourCost) * transportationRate;

  const subtotal = materialCost + labourCost + transportationCost;
  const tax = subtotal * 0.18; // 18% GST
  const totalCost = subtotal + tax;

  return {
    materialCost: Math.round(materialCost),
    labourCost: Math.round(labourCost),
    transportationCost: Math.round(transportationCost),
    subtotal: Math.round(subtotal),
    tax: Math.round(tax),
    totalCost: Math.round(totalCost),
  };
};

module.exports = { calculateFenceCost, estimateProjectCost };
