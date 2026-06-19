document.addEventListener('DOMContentLoaded', () => {
  const DATA_URL = 'data.json';
  
  // Projection Engine Configurations
  const factors = {
    opp: { 1: 1.25, 2: 1.1, 3: 1.0, 4: 0.85, 5: 0.7 },
    form: { 1: 0.7, 2: 0.85, 3: 1.0, 4: 1.15, 5: 1.3 }
  };
  
  const labels = {
    opp: { 1: "Tier 1 (Soft)", 2: "Tier 2", 3: "Tier 3 (Avg)", 4: "Tier 4", 5: "Tier 5 (Elite)" },
    form: { 1: "Poor", 2: "Below Avg", 3: "Average", 4: "Strong", 5: "Dominant" }
  };

  // State
  let globalStats = null;

  async function init() {
    try {
      const response = await fetch(DATA_URL + '?t=' + new Date().getTime());
      if (!response.ok) throw new Error('Failed to fetch data');
      const data = await response.json();
      
      processData(data.tournaments);
      renderHistory(data.tournaments);
      setupProjectionEngine();
      
      // Animate total goals counter
      animateCounter('total-goals', globalStats.goals);
      
    } catch (error) {
      console.error('Initialization error:', error);
      document.getElementById('history-body').innerHTML = `<tr><td colspan="8" style="text-align:center; color: red;">Failed to load data. Ensure data.json exists.</td></tr>`;
    }
  }

  function processData(tournaments) {
    globalStats = tournaments.reduce((acc, t) => {
      acc.apps += t.apps;
      acc.mins += t.minutes;
      acc.goals += t.goals;
      acc.asts += t.assists;
      return acc;
    }, { apps: 0, mins: 0, goals: 0, asts: 0 });

    const ga90 = globalStats.mins > 0 ? ((globalStats.goals + globalStats.asts) / globalStats.mins * 90).toFixed(2) : 0;
    const g90 = globalStats.mins > 0 ? (globalStats.goals / globalStats.mins * 90).toFixed(2) : 0;

    globalStats.ga90 = ga90;
    globalStats.g90 = g90;

    // Render Metrics Grid
    const metricsGrid = document.getElementById('metrics-grid');
    metricsGrid.innerHTML = `
      <div class="metric-card">
        <span class="val">${globalStats.apps}</span>
        <span class="lbl">Appearances</span>
      </div>
      <div class="metric-card">
        <span class="val">${globalStats.mins}</span>
        <span class="lbl">Minutes Played</span>
      </div>
      <div class="metric-card">
        <span class="val">${globalStats.asts}</span>
        <span class="lbl">Total Assists</span>
      </div>
      <div class="metric-card">
        <span class="val">${globalStats.ga90}</span>
        <span class="lbl">G+A per 90</span>
      </div>
    `;
  }

  function renderHistory(tournaments) {
    const tbody = document.getElementById('history-body');
    tbody.innerHTML = tournaments.map(t => {
      const ga90 = t.minutes > 0 ? ((t.goals + t.assists) / t.minutes * 90).toFixed(2) : 0;
      return `
        <tr>
          <td>${t.year}</td>
          <td>${t.host}</td>
          <td>${t.age}</td>
          <td>${t.apps}</td>
          <td>${t.minutes}</td>
          <td>${t.goals}</td>
          <td>${t.assists}</td>
          <td>${ga90}</td>
        </tr>
      `;
    }).join('');
  }

  function setupProjectionEngine() {
    const inputs = {
      mins: document.getElementById('input-mins'),
      opp: document.getElementById('input-opp'),
      form: document.getElementById('input-form')
    };

    const vals = {
      mins: document.getElementById('val-mins'),
      opp: document.getElementById('val-opp'),
      form: document.getElementById('val-form')
    };

    const outputs = {
      xg: document.getElementById('out-xg'),
      prob: document.getElementById('out-prob')
    };

    function update() {
      const mins = parseInt(inputs.mins.value);
      const opp = parseInt(inputs.opp.value);
      const form = parseInt(inputs.form.value);

      // Update Labels
      vals.mins.textContent = mins;
      vals.opp.textContent = labels.opp[opp];
      vals.form.textContent = labels.form[form];

      // Math
      const baseG90 = parseFloat(globalStats.g90) || 0.4; // Fallback if data weird
      
      const adjRate = baseG90 * factors.opp[opp] * factors.form[form];
      const xG = (adjRate * (mins / 90));
      
      // Poisson approx for scoring at least 1 goal
      const scoreProb = (1 - Math.exp(-xG)) * 100;

      outputs.xg.textContent = xG.toFixed(2);
      outputs.prob.textContent = Math.round(scoreProb) + '%';
    }

    // Bind events
    Object.values(inputs).forEach(input => {
      input.addEventListener('input', update);
    });

    // Initial calc
    update();
  }

  function animateCounter(id, target) {
    const el = document.getElementById(id);
    let current = 0;
    const duration = 1500; // ms
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        clearInterval(timer);
        el.textContent = target;
      } else {
        el.textContent = Math.floor(current);
      }
    }, stepTime);
  }

  // Run
  init();
});