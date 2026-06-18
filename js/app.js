import {
  PLAYER,
  CAREER_TOTALS,
  TOURNAMENTS,
  MATCHES,
} from '../data/stats.js';
import { RonaldoPredictor } from './predictor.js';

const predictor = new RonaldoPredictor();

function renderHero() {
  document.getElementById('player-name').textContent = PLAYER.name;
  document.getElementById('last-updated').textContent = PLAYER.lastUpdated;
}

function renderCareerStats() {
  const grid = document.getElementById('career-stats');
  const items = [
    { value: CAREER_TOTALS.appearances, label: 'Appearances' },
    { value: CAREER_TOTALS.goals, label: 'Goals' },
    { value: CAREER_TOTALS.assists, label: 'Assists' },
    { value: PLAYER.worldCupTournaments, label: 'Tournaments' },
    { value: (CAREER_TOTALS.goals / CAREER_TOTALS.appearances).toFixed(2), label: 'Goals/Game' },
    { value: CAREER_TOTALS.bestFinish, label: 'Best Finish' },
  ];

  grid.innerHTML = items
    .map(
      (i) => `
    <div class="stat-card">
      <div class="value">${i.value}</div>
      <div class="label">${i.label}</div>
    </div>`
    )
    .join('');
}

function renderTournaments() {
  const list = document.getElementById('tournament-list');
  list.innerHTML = TOURNAMENTS.map((t) => {
    const isActive = t.year === 2026;
    return `
      <div class="tournament-row ${isActive ? 'active' : ''}">
        <div class="tournament-year">${t.year}</div>
        <div>
          <div>${t.host}</div>
          <div class="tournament-meta">Age ${t.age} · ${t.result}</div>
        </div>
        <div class="tournament-stats">
          <strong>${t.goals}G</strong> / ${t.assists}A · ${t.appearances} apps
        </div>
      </div>`;
  }).join('');
}

function renderMatches(filter = 'all') {
  const tbody = document.getElementById('match-tbody');
  const filtered =
    filter === 'all' ? MATCHES : MATCHES.filter((m) => String(m.year) === filter);

  tbody.innerHTML = filtered
    .map(
      (m) => `
    <tr>
      <td>${m.date}</td>
      <td>${m.year}</td>
      <td>${m.opponent}</td>
      <td>${m.result}</td>
      <td><span class="stage-tag">${m.stage}</span></td>
      <td>${m.goals > 0 ? `<span class="goal-badge">${m.goals}</span>` : '—'}</td>
      <td>${m.assists > 0 ? `<span class="goal-badge assist-badge">${m.assists}</span>` : '—'}</td>
      <td>${m.minutes}'</td>
      <td style="color:var(--muted);font-size:0.8rem">${m.notes || ''}</td>
    </tr>`
    )
    .join('');
}

function renderPredictions() {
  const upcoming = predictor.predictUpcoming();
  const container = document.getElementById('upcoming-predictions');

  container.innerHTML = upcoming
    .map(
      (p) => `
    <div class="prediction-card">
      <h3>Portugal vs ${p.opponent}</h3>
      <div class="match-date">${formatDate(p.date)} · ${p.venue}</div>
      <div class="prediction-metrics">
        <div class="metric">
          <div class="num">${(p.goalProbability * 100).toFixed(0)}%</div>
          <div class="lbl">Goal chance</div>
        </div>
        <div class="metric">
          <div class="num">${p.predictedGoals}</div>
          <div class="lbl">Exp. goals</div>
        </div>
        <div class="metric">
          <div class="num">${p.expectedMinutes}'</div>
          <div class="lbl">Exp. minutes</div>
        </div>
      </div>
      <div>
        <span class="impact-tag ${p.rating.tier}">${p.rating.label}</span>
        <span style="margin-left:0.5rem;color:var(--muted);font-size:0.8rem">
          xG: ${p.expectedXG} · Confidence: ${(p.confidence * 100).toFixed(0)}%
        </span>
      </div>
      <div class="prob-bar" title="Goal probability">
        <div class="prob-bar-fill" style="width:${p.goalProbability * 100}%"></div>
      </div>
    </div>`
    )
    .join('');

  const knockout = predictor.predictKnockout();
  const koContainer = document.getElementById('knockout-predictions');
  koContainer.innerHTML = knockout
    .map(
      (k) => `
    <div class="prediction-card">
      <h3>${k.stage}</h3>
      <div class="match-date">${(k.advancementProbability * 100).toFixed(0)}% chance Portugal reaches this round</div>
      <div class="prediction-metrics">
        <div class="metric">
          <div class="num">${(k.goalProbability * 100).toFixed(0)}%</div>
          <div class="lbl">Goal chance</div>
        </div>
        <div class="metric">
          <div class="num">${k.predictedGoals}</div>
          <div class="lbl">Exp. goals</div>
        </div>
        <div class="metric">
          <div class="num">${k.expectedMinutes}'</div>
          <div class="lbl">Exp. minutes</div>
        </div>
      </div>
      <div class="prob-bar">
        <div class="prob-bar-fill" style="width:${k.advancementProbability * 100}%"></div>
      </div>
    </div>`
    )
    .join('');
}

function renderProjections() {
  const proj = predictor.predictTournamentTotals();
  const banner = document.getElementById('projection-banner');
  banner.innerHTML = `
    <div class="projection-item">
      <div class="big">${proj.projectedTournamentGoals}</div>
      <div class="desc">Projected 2026 WC goals</div>
    </div>
    <div class="projection-item">
      <div class="big">${proj.projectedCareerGoals}</div>
      <div class="desc">Projected career WC goals</div>
    </div>
    <div class="projection-item">
      <div class="big">${(proj.willScoreAt6thWorldCup * 100).toFixed(0)}%</div>
      <div class="desc">Chance to score at 6th World Cup</div>
    </div>
    <div class="projection-item">
      <div class="big">${proj.projectedAppearances}</div>
      <div class="desc">Projected total appearances</div>
    </div>`;
}

function renderRecords() {
  const list = document.getElementById('records-list');
  list.innerHTML = CAREER_TOTALS.records.map((r) => `<li>${r}</li>`).join('');
}

function renderCharts() {
  renderGoalsChart();
  renderAgeChart();
}

function renderGoalsChart() {
  const canvas = document.getElementById('goals-chart');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = 260 * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = '260px';
  ctx.scale(dpr, dpr);

  const w = rect.width;
  const h = 260;
  const pad = { top: 30, right: 20, bottom: 40, left: 40 };
  const chartW = w - pad.left - pad.right;
  const chartH = h - pad.top - pad.bottom;

  const data = TOURNAMENTS.map((t) => ({
    label: String(t.year),
    goals: t.goals,
    apps: t.appearances,
  }));

  const maxVal = Math.max(...data.map((d) => d.goals), 1);
  const barW = chartW / data.length * 0.55;
  const gap = chartW / data.length;

  ctx.clearRect(0, 0, w, h);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
  }

  data.forEach((d, i) => {
    const x = pad.left + gap * i + (gap - barW) / 2;
    const barH = (d.goals / maxVal) * chartH;
    const y = pad.top + chartH - barH;

    const grad = ctx.createLinearGradient(x, y, x, pad.top + chartH);
    grad.addColorStop(0, '#f5c842');
    grad.addColorStop(1, '#d63031');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, [6, 6, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#f0f4ff';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(d.goals, x + barW / 2, y - 8);

    ctx.fillStyle = '#8b95b0';
    ctx.font = '11px sans-serif';
    ctx.fillText(d.label, x + barW / 2, h - 12);
  });

  ctx.fillStyle = '#8b95b0';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Goals per tournament', pad.left, 18);
}

function renderAgeChart() {
  const canvas = document.getElementById('age-chart');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = 260 * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = '260px';
  ctx.scale(dpr, dpr);

  const w = rect.width;
  const h = 260;
  const pad = { top: 30, right: 20, bottom: 40, left: 40 };
  const chartW = w - pad.left - pad.right;
  const chartH = h - pad.top - pad.bottom;

  const trends = predictor.getTrends();
  const points = trends.scoringRateByAge;

  const maxRate = Math.max(...points.map((p) => p.rate), 0.5);
  const minAge = Math.min(...points.map((p) => p.age));
  const maxAge = Math.max(...points.map((p) => p.age));

  ctx.clearRect(0, 0, w, h);

  const toX = (age) => pad.left + ((age - minAge) / (maxAge - minAge)) * chartW;
  const toY = (rate) => pad.top + chartH - (rate / maxRate) * chartH;

  // Area fill
  ctx.beginPath();
  points.forEach((p, i) => {
    const x = toX(p.age);
    const y = toY(p.rate);
    if (i === 0) ctx.moveTo(x, pad.top + chartH);
    ctx.lineTo(x, y);
  });
  const last = points[points.length - 1];
  ctx.lineTo(toX(last.age), pad.top + chartH);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
  grad.addColorStop(0, 'rgba(78, 205, 196, 0.3)');
  grad.addColorStop(1, 'rgba(78, 205, 196, 0)');
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.strokeStyle = '#4ecdc4';
  ctx.lineWidth = 2.5;
  points.forEach((p, i) => {
    const x = toX(p.age);
    const y = toY(p.rate);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Points
  points.forEach((p) => {
    const x = toX(p.age);
    const y = toY(p.rate);
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = p.age === 41 ? '#f5c842' : '#4ecdc4';
    ctx.fill();

    ctx.fillStyle = '#8b95b0';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${p.age}y`, x, h - 12);
  });

  ctx.fillStyle = '#8b95b0';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Goals per game by age', pad.left, 18);
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function setupTabs() {
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });
}

function setupFilter() {
  const select = document.getElementById('year-filter');
  const years = [...new Set(MATCHES.map((m) => m.year))].sort();
  years.forEach((y) => {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    select.appendChild(opt);
  });
  select.addEventListener('change', (e) => renderMatches(e.target.value));
}

function init() {
  renderHero();
  renderCareerStats();
  renderTournaments();
  renderMatches();
  renderPredictions();
  renderProjections();
  renderRecords();
  renderCharts();
  setupTabs();
  setupFilter();

  window.addEventListener('resize', () => {
    renderCharts();
  });
}

document.addEventListener('DOMContentLoaded', init);
