/* =====================================================
   charts.js — Chart.js Visualizations
   ===================================================== */

/* Keep chart instances so we can destroy/recreate on theme change */
let savingsChartInstance = null;
let mixChartInstance     = null;

/* =====================================================
   SAVINGS BAR CHART
   Renders a 10-year cumulative profit/loss chart.
   Called from calculator.js after each calculation.
   ===================================================== */

/**
 * @param {number} effectiveCost  — net cost after subsidy (₹)
 * @param {number} annualNet      — net annual savings after maintenance (₹)
 */
function renderSavingsChart(effectiveCost, annualNet) {
  const ctx  = document.getElementById('savingsChart').getContext('2d');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  // Color tokens from CSS variables
  const gridColor = isDark ? '#1e3a1e' : '#c8e0c8';
  const textColor = isDark ? '#557055' : '#6b886b';

  // Build 10-year cumulative data (in thousands ₹)
  const years      = Array.from({ length: 10 }, (_, i) => i + 1);
  const cumulative = years.map(y => {
    const net = (annualNet * y) - effectiveCost;
    return Math.round(net / 1000); // convert to ₹K
  });

  // Destroy old chart instance before creating new one
  if (savingsChartInstance) {
    savingsChartInstance.destroy();
    savingsChartInstance = null;
  }

  savingsChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: years.map(y => 'Y' + y),
      datasets: [{
        label: 'Net Profit (₹K)',
        data: cumulative,
        backgroundColor: cumulative.map(v => v >= 0 ? '#4db87088' : '#ef444488'),
        borderColor:     cumulative.map(v => v >= 0 ? '#1a8a3a'   : '#dc2626'),
        borderWidth: 1.5,
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => `₹${ctx.raw}K`,
          }
        }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: textColor, font: { size: 10 } }
        },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: textColor,
            font: { size: 10 },
            callback: v => '₹' + v + 'K',
          }
        }
      }
    }
  });
}

/* =====================================================
   ENERGY MIX DOUGHNUT (India 2024)
   ===================================================== */
function renderMixChart() {
  const ctx    = document.getElementById('mixChart').getContext('2d');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  if (mixChartInstance) {
    mixChartInstance.destroy();
    mixChartInstance = null;
  }

  mixChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Solar', 'Wind', 'Hydro', 'Biomass', 'Others RE', 'Thermal', 'Nuclear'],
      datasets: [{
        data: [72, 45, 47, 12, 4, 200, 7],
        backgroundColor: [
          '#fbbf24', // Solar — yellow
          '#38bdf8', // Wind  — blue
          '#6366f1', // Hydro — indigo
          '#34d399', // Biomass — green
          '#a78bfa', // Others — purple
          '#6b7280', // Thermal — gray
          '#f97316', // Nuclear — orange
        ],
        borderWidth: 0,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color:    isDark ? '#90c090' : '#3a5a3a',
            font:     { size: 10 },
            boxWidth: 10,
            padding:  8,
          }
        },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.label}: ${ctx.raw} GW`
          }
        }
      }
    }
  });
}

// Initialize energy mix chart on page load
window.addEventListener('load', renderMixChart);

// Expose to global scope (used by darkmode.js for theme-aware re-render)
window.renderSavingsChart = renderSavingsChart;
window.renderMixChart     = renderMixChart;
