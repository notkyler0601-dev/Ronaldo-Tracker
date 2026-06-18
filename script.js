const tournamentStats = [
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

const totals = tournamentStats.reduce(
  (sum, tournament) => ({
    apps: sum.apps + tournament.apps,
    starts: sum.starts + tournament.starts,
    minutes: sum.minutes + tournament.minutes,
    goals: sum.goals + tournament.goals,
    assists: sum.assists + tournament.assists
  }),
  { apps: 0, starts: 0, minutes: 0, goals: 0, assists: 0 }
);

const recentStats = tournamentStats
  .filter((tournament) => tournament.year >= 2018)
  .reduce(
    (sum, tournament) => ({
      minutes: sum.minutes + tournament.minutes,
      goals: sum.goals + tournament.goals,
      assists: sum.assists + tournament.assists
    }),
    { minutes: 0, goals: 0, assists: 0 }
  );

const formatNumber = (value, digits = 2) => value.toFixed(digits);

const per90 = (value, minutes) => (minutes > 0 ? (value / minutes) * 90 : 0);

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function renderCareerSummary() {
  document.querySelector("#hero-goals").textContent = totals.goals;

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
  document.querySelector("#stats-table").innerHTML = tournamentStats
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

function renderGoalsChart() {
  const maxGoals = Math.max(...tournamentStats.map((tournament) => tournament.goals));

  document.querySelector("#goals-chart").innerHTML = tournamentStats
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
  document.querySelector("#timeline-list").innerHTML = tournamentStats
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

function weightedRate(stat) {
  const careerRate = per90(totals[stat], totals.minutes);
  const recentRate = per90(recentStats[stat], recentStats.minutes);

  return careerRate * 0.45 + recentRate * 0.55;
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

  if (expectedGoals >= 0.5) {
    return `In a ${values.minutes}-minute role against a ${opponent} opponent, ${creation} service and ${penaltyContext} penalty context make Ronaldo a high-touch scoring threat with a ${scoreProbability}% scoring chance.`;
  }

  if (expectedGoals >= 0.25) {
    return `This setup points to a realistic scoring window: Ronaldo projects as a primary finisher, but the forecast depends heavily on Portugal sustaining ${creation} chance creation.`;
  }

  return `The model sees a quieter scenario, usually driven by reduced minutes, tougher defensive quality, or limited service into Ronaldo's preferred shooting zones.`;
}

function updatePrediction() {
  const values = {
    minutes: Number(document.querySelector("#minutes").value),
    difficulty: Number(document.querySelector("#difficulty").value),
    creation: Number(document.querySelector("#creation").value),
    penalties: Number(document.querySelector("#penalties").value),
    pressure: Number(document.querySelector("#pressure").value)
  };

  updateRangeLabels(values);

  const goalRate =
    weightedRate("goals") *
    factors.difficulty[values.difficulty] *
    factors.creation[values.creation] *
    factors.penalties[values.penalties] *
    factors.pressure[values.pressure];

  const assistRate =
    weightedRate("assists") *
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

function initPredictionControls() {
  document.querySelectorAll("#prediction-form input").forEach((input) => {
    input.addEventListener("input", updatePrediction);
  });

  updatePrediction();
}

renderCareerSummary();
renderStatsTable();
renderGoalsChart();
renderTimeline();
initPredictionControls();
