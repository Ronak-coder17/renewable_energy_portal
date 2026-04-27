/* =====================================================
   calculator.js — Cost-Benefit Calculator Logic
   ===================================================== */

/* ---- Input presets per energy type ---- */
const PRESETS = {
  solar:  { capacity: 5,  install: 300000, units: 600,  bill: 3500, subsidy: 78000, maint: 5000  },
  wind:   { capacity: 10, install: 600000, units: 1200, bill: 7000, subsidy: 0,     maint: 15000 },
  biogas: { capacity: 2,  install: 40000,  units: 200,  bill: 1800, subsidy: 18500, maint: 2000  },
};

/* ---- DOM references ---- */
const calcBtn    = document.getElementById('calcBtn');
const energyType = document.getElementById('energyType');

/* ---- Event listeners ---- */
calcBtn.addEventListener('click', calculateEnergy);

// Auto-fill inputs when energy type changes
energyType.addEventListener('change', () => {
  const p = PRESETS[energyType.value];
  document.getElementById('capacity').value    = p.capacity;
  document.getElementById('installCost').value = p.install;
  document.getElementById('monthlyUnits').value = p.units;
  document.getElementById('monthlyBill').value  = p.bill;
  document.getElementById('subsidy').value      = p.subsidy;
  document.getElementById('maintenance').value  = p.maint;
  calculateEnergy();
});

/* ---- Main calculation function (exported to window for dark mode re-render) ---- */
function calculateEnergy() {
  const installCost   = parseFloat(document.getElementById('installCost').value)   || 0;
  const monthlyUnits  = parseFloat(document.getElementById('monthlyUnits').value)  || 0;
  const monthlyBill   = parseFloat(document.getElementById('monthlyBill').value)   || 0;
  const subsidy       = parseFloat(document.getElementById('subsidy').value)       || 0;
  const maintenance   = parseFloat(document.getElementById('maintenance').value)   || 0;

  // Derived per-unit electricity rate from bill
  const unitRate = monthlyUnits > 0 ? (monthlyBill / monthlyUnits) : 8;

  // Annual gross savings (bill you no longer pay)
  const annualGross  = monthlyUnits * 12 * unitRate;

  // Annual net savings after maintenance
  const netAnnual    = annualGross - maintenance;

  // Effective upfront cost after subsidy
  const effectiveCost = Math.max(installCost - subsidy, 0);

  // Payback period in years
  const payback = netAnnual > 0 ? effectiveCost / netAnnual : Infinity;

  // 25-year net profit
  const lifetimeProfit = (netAnnual * 25) - effectiveCost;

  // CO₂ avoided — India grid emission factor ≈ 0.82 kg CO₂ / kWh
  const co2Kg = Math.round(monthlyUnits * 12 * 0.82);

  // ---- Update DOM ----
  document.getElementById('res-payback').textContent =
    payback === Infinity ? 'N/A' : payback.toFixed(1) + ' yrs';

  document.getElementById('res-annual').textContent =
    '₹' + formatIndian(Math.round(netAnnual));

  document.getElementById('res-lifetime').textContent =
    '₹' + formatIndian(Math.round(lifetimeProfit));

  document.getElementById('res-co2').textContent =
    formatIndian(co2Kg) + ' kg';

  // Rebuild savings chart
  renderSavingsChart(effectiveCost, netAnnual);
}

/**
 * Format a number into Indian short form:
 * 10,000,000 → "1 Cr"   100,000 → "1 L"   1000 → "1K"
 */
function formatIndian(n) {
  if (n >= 10000000) return (n / 10000000).toFixed(1) + ' Cr';
  if (n >= 100000)   return (n / 100000).toFixed(1)   + ' L';
  if (n >= 1000)     return (n / 1000).toFixed(1)     + 'K';
  return n.toString();
}

// Run calculation once on page load to populate results with defaults
window.addEventListener('load', calculateEnergy);

// Expose to global scope so darkmode.js can call it
window.calculateEnergy = calculateEnergy;
