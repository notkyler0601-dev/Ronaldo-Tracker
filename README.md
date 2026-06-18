# Ronaldo World Cup Tracker

A dependency-free static website that tracks Cristiano Ronaldo's FIFA World Cup
stats, logs 2026 World Cup performances, and projects a future match performance
from historical and current-tournament rates.

## Features

- Career summary cards for appearances, goals, assists, minutes, and per-90 rates
- Tournament-by-tournament World Cup table from 2006 through 2026
- 2026 World Cup match logger for opponent, stage, result, minutes, goals,
  assists, shots, shots on target, xG, xA, and notes
- Browser-local persistence for 2026 entries, so the tracker can be updated
  throughout the tournament without a backend
- Interactive prediction panel for expected goals, assists, shots, scoring chance,
  and confidence band, with an option to blend logged 2026 form into the model
- Responsive layout that works on desktop and mobile

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Tracking 2026 stats

Use the **2026 World Cup tracker** section to add each match Ronaldo plays. The
site recalculates:

- 2026 appearances, minutes, goals, assists, shots, and xG
- the 2026 row in the tournament table
- career totals that include logged 2026 entries
- the goal chart and timeline
- optional 2026-form weighting in the prediction model

Entries are stored in the browser's `localStorage`. Clearing browser data or
using another device/browser will start with an empty 2026 log.

## Prediction model

The forecast starts with Ronaldo's historical World Cup goals and assists per 90
minutes, weights recent tournament output more heavily, optionally blends logged
2026 form, then adjusts for:

- expected minutes
- opponent difficulty
- Portugal chance creation
- penalty likelihood
- match pressure

The result is a scenario estimate for exploration and should not be treated as a
guarantee or betting model.
