const historicalTournamentStats = [
  {
    year: 2006,
    host: "Germany",
    age: 21,
    apps: 6,
    starts: 6,
    minutes: 484,
    goals: 1,
    assists: 0,
    finish: "4th place",
    note: "First World Cup goal, a penalty against Iran."
  },
  {
    year: 2010,
    host: "South Africa",
    age: 25,
    apps: 4,
    starts: 4,
    minutes: 360,
    goals: 1,
    assists: 1,
    finish: "Round of 16",
    note: "Scored in Portugal's 7-0 win over North Korea."
  },
  {
    year: 2014,
    host: "Brazil",
    age: 29,
    apps: 3,
    starts: 3,
    minutes: 270,
    goals: 1,
    assists: 1,
    finish: "Group stage",
    note: "Set up a late equalizer against the United States and scored against Ghana."
  },
  {
    year: 2018,
    host: "Russia",
    age: 33,
    apps: 4,
    starts: 4,
    minutes: 360,
    goals: 4,
    assists: 0,
    finish: "Round of 16",
    note: "Delivered a hat-trick against Spain and a winner against Morocco."
  },
  {
    year: 2022,
    host: "Qatar",
    age: 37,
    apps: 5,
    starts: 3,
    minutes: 291,
    goals: 1,
    assists: 0,
    finish: "Quarter-finals",
    note: "Became the first men's player to score in five World Cups."
  }
];

const trackerStorageKey = "ronaldo-2026-world-cup-matches";

let worldCup2026Matches = load2026Matches();

const labels = {
  difficulty: {
    1: "Soft",
    2: "Manageable",
    3: "Balanced",
    4: "Difficult",
    5: "Elite"
  },
  creation: {
    1: "Low",
    2: "Limited",
    3: "Average",
    4: "Strong",
    5: "Dominant"
  },
  penalties: {
    1: "Unlikely",
    2: "Low",
    3: "Normal",
    4: "Elevated",
    5: "High"
  },
  pressure: {
    1: "Friendly rhythm",
    2: "Group control",
    3: "Tournament tempo",
    4: "Knockout intensity",
    5: "Must-win chaos"
  }
};

const factors = {
  difficulty: {
    1: 1.22,
    2: 1.1,
    3: 1,
    4: 0.87,
    5: 0.72
  },
  creation: {
    1: 0.72,
    2: 0.86,
    3: 1,
    4: 1.15,
    5: 1.3
  },
  penalties: {
    1: 0.82,
    2: 0.92,
    3: 1,
    4: 1.12,
    5: 1.26
  },
  pressure: {
    1: 1.04,
    2: 1.02,
    3: 1,
    4: 0.96,
    5: 0.9
  }
};

const formatNumber = (value, digits = 2) => value.toFixed(digits);

const per90 = (value, minutes) => (minutes > 0 ? (value / minutes) * 90 : 0);

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const safeNumber = (value) => {
  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : 0;
};

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const createMatchId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `match-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

function sumTournamentStats(tournaments) {
  return tournaments.reduce(
    (sum, tournament) => ({
      apps: sum.apps + tournament.apps,
      starts: sum.starts + tournament.starts,
      minutes: sum.minutes + tournament.minutes,
      goals: sum.goals + tournament.goals,
      assists: sum.assists + tournament.assists
    }),
    { apps: 0, starts: 0, minutes: 0, goals: 0, assists: 0 }
  );
}

const historicalTotals = sumTournamentStats(historicalTournamentStats);

const recentStats = historicalTournamentStats
  .filter((tournament) => tournament.year >= 2018)
  .reduce(
    (sum, tournament) => ({
      minutes: sum.minutes + tournament.minutes,
      goals: sum.goals + tournament.goals,
      assists: sum.assists + tournament.assists
    }),
    { minutes: 0, goals: 0, assists: 0 }
  );

function normalizeMatch(match) {
  return {
    id: match.id || createMatchId(),
    date: match.date || "",
    stage: match.stage || "Group stage",
    opponent: match.opponent || "",
    result: match.result || "",
    started: match.started === "no" ? "no" : "yes",
    minutes: clamp(safeNumber(match.minutes), 0, 130),
    goals: clamp(safeNumber(match.goals), 0, 10),
    assists: clamp(safeNumber(match.assists), 0, 10),
    shots: clamp(safeNumber(match.shots), 0, 20),
    shotsOnTarget: clamp(safeNumber(match.shotsOnTarget), 0, 20),
    xg: clamp(safeNumber(match.xg), 0, 5),
    xa: clamp(safeNumber(match.xa), 0, 5),
    notes: match.notes || ""
  };
}

function load2026Matches() {
  if (typeof localStorage === "undefined") {
    return [];
  }

  try {
    const rawMatches = JSON.parse(localStorage.getItem(trackerStorageKey) || "[]");

    if (!Array.isArray(rawMatches)) {
      return [];
    }

    return rawMatches.map(normalizeMatch).filter((match) => match.opponent.trim());
  } catch (error) {
    return [];
  }
}

function save2026Matches() {
  if (typeof localStorage === "undefined") {
    return;
  }

  localStorage.setItem(trackerStorageKey, JSON.stringify(worldCup2026Matches));
}

function get2026Totals() {
  return worldCup2026Matches.reduce(
    (sum, match) => {
      const appeared =
        match.minutes > 0 ||
        match.goals > 0 ||
        match.assists > 0 ||
        match.shots > 0 ||
        match.xg > 0 ||
        match.xa > 0;

      return {
        apps: sum.apps + (appeared ? 1 : 0),
        starts: sum.starts + (match.started === "yes" && appeared ? 1 : 0),
        minutes: sum.minutes + match.minutes,
        goals: sum.goals + match.goals,
        assists: sum.assists + match.assists,
        shots: sum.shots + match.shots,
        shotsOnTarget: sum.shotsOnTarget + match.shotsOnTarget,
        xg: sum.xg + match.xg,
        xa: sum.xa + match.xa
      };
    },
    {
      apps: 0,
      starts: 0,
      minutes: 0,
      goals: 0,
      assists: 0,
      shots: 0,
      shotsOnTarget: 0,
      xg: 0,
      xa: 0
    }
  );
}

function getCareerTotals() {
  const totals2026 = get2026Totals();

  return {
    apps: historicalTotals.apps + totals2026.apps,
    starts: historicalTotals.starts + totals2026.starts,
    minutes: historicalTotals.minutes + totals2026.minutes,
    goals: historicalTotals.goals + totals2026.goals,
    assists: historicalTotals.assists + totals2026.assists
  };
}

function getTournamentRows() {
  const totals2026 = get2026Totals();
  const hasTrackedMatches = worldCup2026Matches.length > 0;

  return [
    ...historicalTournamentStats,
    {
      year: 2026,
      host: "Canada/Mexico/USA",
      age: 41,
      apps: totals2026.apps,
      starts: totals2026.starts,
      minutes: totals2026.minutes,
      goals: totals2026.goals,
      assists: totals2026.assists,
      finish: hasTrackedMatches ? "In progress (tracked locally)" : "Not logged yet",
      note: hasTrackedMatches
        ? "2026 totals are calculated from the match log."
        : "Add match entries to track Ronaldo's 2026 tournament."
    }
  ];
}

function renderCareerSummary() {
  const totals = getCareerTotals();
  const totals2026 = get2026Totals();
  const hasTrackedMatches = worldCup2026Matches.length > 0;

  document.querySelector("#hero-goals").textContent = totals.goals;
  document.querySelector("#hero-summary-text").textContent = hasTrackedMatches
    ? `goals including ${totals2026.goals} logged in 2026`
    : "goals before 2026 tracking entries";

  const quickStats = [
    ["Apps", totals.apps],
    ["Minutes", totals.minutes.toLocaleString()],
    ["Assists", totals.assists],
    ["G+A/90", formatNumber(per90(totals.goals + totals.assists, totals.minutes))]
  ];

  document.querySelector("#quick-stats").innerHTML = quickStats
    .map(
      ([label, value]) => `
        <div class="quick-stat">
          <strong>${value}</strong>
          <span>${label}</span>
        </div>
      `
    )
    .join("");

  const cards = [
    ["Appearances", totals.apps],
    ["Goals", totals.goals],
    ["Assists", totals.assists],
    ["Goal rate", `${formatNumber(per90(totals.goals, totals.minutes))}/90`]
  ];

  document.querySelector("#career-cards").innerHTML = cards
    .map(
      ([label, value]) => `
        <article class="stat-card">
          <strong>${value}</strong>
          <span>${label}</span>
        </article>
      `
    )
    .join("");
}

function renderStatsTable() {
  document.querySelector("#stats-table").innerHTML = getTournamentRows()
    .map((tournament) => {
      const goalInvolvementRate = per90(tournament.goals + tournament.assists, tournament.minutes);

      return `
        <tr>
          <td>${tournament.year}</td>
          <td>${tournament.host}</td>
          <td>${tournament.age}</td>
          <td>${tournament.apps}</td>
          <td>${tournament.starts}</td>
          <td>${tournament.minutes}</td>
          <td>${tournament.goals}</td>
          <td>${tournament.assists}</td>
          <td>${formatNumber(goalInvolvementRate)}</td>
          <td>${tournament.finish}</td>
        </tr>
      `;
    })
    .join("");
}

function render2026Tracker() {
  const totals2026 = get2026Totals();
  const cards = [
    ["Apps", totals2026.apps],
    ["Minutes", totals2026.minutes],
    ["Goals", totals2026.goals],
    ["Assists", totals2026.assists],
    ["Shots", totals2026.shots],
    ["xG", formatNumber(totals2026.xg)]
  ];

  document.querySelector("#tracker-2026-cards").innerHTML = cards
    .map(
      ([label, value]) => `
        <article class="stat-card">
          <strong>${value}</strong>
          <span>${label}</span>
        </article>
      `
    )
    .join("");

  const sortedMatches = [...worldCup2026Matches].sort((a, b) => {
    if (!a.date && !b.date) {
      return 0;
    }

    if (!a.date) {
      return 1;
    }

    if (!b.date) {
      return -1;
    }

    return a.date.localeCompare(b.date);
  });

  document.querySelector("#tracker-2026-table").innerHTML = sortedMatches
    .map(
      (match) => `
        <tr title="${escapeHtml(match.notes || "No notes")}">
          <td>${escapeHtml(match.date || "TBD")}</td>
          <td>${escapeHtml(match.stage)}</td>
          <td>${escapeHtml(match.opponent)}</td>
          <td>${escapeHtml(match.result || "-")}</td>
          <td>${match.minutes}</td>
          <td>${match.goals}</td>
          <td>${match.assists}</td>
          <td>${match.shots}</td>
          <td>${formatNumber(match.xg)}</td>
          <td>${formatNumber(match.xa)}</td>
          <td><button class="delete-match" type="button" data-delete-match="${escapeHtml(match.id)}">Delete</button></td>
        </tr>
      `
    )
    .join("");

  document
    .querySelector("#tracker-empty-state")
    .classList.toggle("is-visible", worldCup2026Matches.length === 0);
  document.querySelector("#tracker-match-count").textContent =
    worldCup2026Matches.length === 1 ? "1 match logged" : `${worldCup2026Matches.length} matches logged`;
}

function renderGoalsChart() {
  const tournamentRows = getTournamentRows();
  const maxGoals = Math.max(...tournamentRows.map((tournament) => tournament.goals), 1);

  document.querySelector("#goals-chart").innerHTML = tournamentRows
    .map((tournament) => {
      const height = Math.max((tournament.goals / maxGoals) * 100, 8);

      return `
        <div class="bar-column">
          <div class="bar" style="height: ${height}%">${tournament.goals}</div>
          <div class="bar-label">${tournament.year}</div>
        </div>
      `;
    })
    .join("");
}

function renderTimeline() {
  document.querySelector("#timeline-list").innerHTML = getTournamentRows()
    .map(
      (tournament) => `
        <article class="timeline-item">
          <strong>${tournament.year} • ${tournament.host}</strong>
          <p>${tournament.note}</p>
        </article>
      `
    )
    .join("");
}

function weightedRate(stat, includeCurrentForm) {
  const careerRate = per90(historicalTotals[stat], historicalTotals.minutes);
  const recentRate = per90(recentStats[stat], recentStats.minutes);
  const historicalRate = careerRate * 0.45 + recentRate * 0.55;
  const totals2026 = get2026Totals();

  if (!includeCurrentForm || totals2026.minutes < 15) {
    return historicalRate;
  }

  const currentRate = per90(totals2026[stat], totals2026.minutes);
  const formWeight = clamp(totals2026.minutes / 450, 0.12, 0.4);

  return historicalRate * (1 - formWeight) + currentRate * formWeight;
}

function updateRangeLabels(values) {
  document.querySelector("#minutes-value").textContent = `${values.minutes} min`;
  document.querySelector("#difficulty-value").textContent = labels.difficulty[values.difficulty];
  document.querySelector("#creation-value").textContent = labels.creation[values.creation];
  document.querySelector("#penalties-value").textContent = labels.penalties[values.penalties];
  document.querySelector("#pressure-value").textContent = labels.pressure[values.pressure];
}

function confidenceBand(values, expectedGoals) {
  const volatility =
    Math.abs(values.difficulty - 3) +
    Math.abs(values.creation - 3) +
    Math.abs(values.penalties - 3) +
    Math.abs(values.pressure - 3);

  if (values.minutes < 35 || volatility >= 6) {
    return "High variance";
  }

  if (expectedGoals >= 0.45 && values.minutes >= 70) {
    return "Strong";
  }

  if (expectedGoals >= 0.25) {
    return "Low-mid";
  }

  return "Thin margin";
}

function describeScenario(values, expectedGoals, scoreProbability) {
  const opponent = labels.difficulty[values.difficulty].toLowerCase();
  const creation = labels.creation[values.creation].toLowerCase();
  const penaltyContext = labels.penalties[values.penalties].toLowerCase();
  const formContext =
    values.include2026Form && get2026Totals().minutes >= 15
      ? " Logged 2026 form is included in the rate baseline."
      : "";

  if (expectedGoals >= 0.5) {
    return `In a ${values.minutes}-minute role against a ${opponent} opponent, ${creation} service and ${penaltyContext} penalty context make Ronaldo a high-touch scoring threat with a ${scoreProbability}% scoring chance.${formContext}`;
  }

  if (expectedGoals >= 0.25) {
    return `This setup points to a realistic scoring window: Ronaldo projects as a primary finisher, but the forecast depends heavily on Portugal sustaining ${creation} chance creation.${formContext}`;
  }

  return `The model sees a quieter scenario, usually driven by reduced minutes, tougher defensive quality, or limited service into Ronaldo's preferred shooting zones.${formContext}`;
}

function updatePrediction() {
  const values = {
    minutes: Number(document.querySelector("#minutes").value),
    difficulty: Number(document.querySelector("#difficulty").value),
    creation: Number(document.querySelector("#creation").value),
    penalties: Number(document.querySelector("#penalties").value),
    pressure: Number(document.querySelector("#pressure").value),
    include2026Form: document.querySelector("#include-2026-form").checked
  };

  updateRangeLabels(values);

  const goalRate =
    weightedRate("goals", values.include2026Form) *
    factors.difficulty[values.difficulty] *
    factors.creation[values.creation] *
    factors.penalties[values.penalties] *
    factors.pressure[values.pressure];

  const assistRate =
    weightedRate("assists", values.include2026Form) *
    (factors.creation[values.creation] * 1.08) *
    (0.95 + (6 - values.difficulty) * 0.02);

  const expectedGoals = clamp(goalRate * (values.minutes / 90), 0, 1.65);
  const expectedAssists = clamp(assistRate * (values.minutes / 90), 0, 0.75);
  const projectedShots = clamp(expectedGoals * 6.8 + values.minutes / 42, 0.4, 7.8);
  const scoreProbability = Math.round((1 - Math.exp(-expectedGoals)) * 100);
  const band = confidenceBand(values, expectedGoals);

  document.querySelector("#projected-goals").textContent = formatNumber(expectedGoals);
  document.querySelector("#projected-assists").textContent = formatNumber(expectedAssists);
  document.querySelector("#projected-shots").textContent = formatNumber(projectedShots, 1);
  document.querySelector("#score-probability").textContent = `${scoreProbability}%`;
  document.querySelector("#confidence-band").textContent = band;
  document.querySelector("#prediction-summary").textContent = describeScenario(
    values,
    expectedGoals,
    scoreProbability
  );
}

function readMatchForm() {
  return normalizeMatch({
    id: createMatchId(),
    date: document.querySelector("#match-date").value,
    stage: document.querySelector("#match-stage").value,
    opponent: document.querySelector("#match-opponent").value.trim(),
    result: document.querySelector("#match-result").value.trim(),
    started: document.querySelector("#match-started").value,
    minutes: document.querySelector("#match-minutes").value,
    goals: document.querySelector("#match-goals").value,
    assists: document.querySelector("#match-assists").value,
    shots: document.querySelector("#match-shots").value,
    shotsOnTarget: document.querySelector("#match-shots-on-target").value,
    xg: document.querySelector("#match-xg").value,
    xa: document.querySelector("#match-xa").value,
    notes: document.querySelector("#match-notes").value.trim()
  });
}

function renderAll() {
  renderCareerSummary();
  renderStatsTable();
  render2026Tracker();
  renderGoalsChart();
  renderTimeline();
  updatePrediction();
}

function initTrackerControls() {
  document.querySelector("#tracker-2026-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const match = readMatchForm();

    if (!match.opponent) {
      document.querySelector("#match-opponent").focus();
      return;
    }

    worldCup2026Matches = [...worldCup2026Matches, match];
    save2026Matches();
    event.currentTarget.reset();
    renderAll();
  });

  document.querySelector("#tracker-2026-table").addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-match]");

    if (!deleteButton) {
      return;
    }

    worldCup2026Matches = worldCup2026Matches.filter((match) => match.id !== deleteButton.dataset.deleteMatch);
    save2026Matches();
    renderAll();
  });

  document.querySelector("#clear-2026-data").addEventListener("click", () => {
    if (worldCup2026Matches.length === 0) {
      return;
    }

    if (!window.confirm("Clear all logged 2026 World Cup matches from this browser?")) {
      return;
    }

    worldCup2026Matches = [];
    save2026Matches();
    renderAll();
  });
}

function initPredictionControls() {
  document.querySelectorAll("#prediction-form input").forEach((input) => {
    input.addEventListener("input", updatePrediction);
  });
}

initTrackerControls();
initPredictionControls();
renderAll();
