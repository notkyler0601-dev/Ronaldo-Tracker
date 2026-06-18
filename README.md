# Ronaldo World Cup Tracker

A dependency-free static website that tracks Cristiano Ronaldo's FIFA World Cup
stats and projects a future match performance from historical tournament rates.

## Features

- Career summary cards for appearances, goals, assists, minutes, and per-90 rates
- Tournament-by-tournament World Cup table from 2006 through 2022
- Interactive prediction panel for expected goals, assists, shots, scoring chance,
  and confidence band
- Responsive layout that works on desktop and mobile

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Prediction model

The forecast starts with Ronaldo's historical World Cup goals and assists per 90
minutes, weights recent tournament output more heavily, then adjusts for:

- expected minutes
- opponent difficulty
- Portugal chance creation
- penalty likelihood
- match pressure

The result is a scenario estimate for exploration and should not be treated as a
guarantee or betting model.
