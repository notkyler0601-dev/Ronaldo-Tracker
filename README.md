# Ronaldo World Cup Tracker

A website that tracks **Cristiano Ronaldo's** FIFA World Cup career statistics and predicts his performances in the 2026 tournament.

## Features

- **Career dashboard** — 23 appearances, 8 goals, 2 assists across 6 World Cups (2006–2026)
- **Tournament timeline** — year-by-year breakdown with results and stats
- **Match log** — every World Cup appearance with goals, assists, minutes, and notes
- **Performance predictions** — upcoming group matches (Uzbekistan, Colombia) and knockout forecasts
- **Analytics charts** — goals per tournament and scoring rate by age

## Quick start

Serve the site locally (requires Python 3):

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

Or use any static file server — no build step required.

## Prediction model

Predictions combine:

1. Career World Cup goal rate (35% weight)
2. Recent tournament form — last 3 editions (45% weight)
3. Age-adjusted baseline (20% weight, decay after peak age 33)
4. Opponent strength (FIFA ranking proxy)
5. Stage difficulty multiplier (knockout rounds reduce expected output)

The result is a scenario estimate for exploration and should not be treated as a guarantee or betting model.

## Project structure

```
├── index.html          # Main page
├── css/styles.css      # Styling
├── data/stats.js       # Ronaldo WC data
├── js/predictor.js     # Prediction engine
└── js/app.js           # UI rendering
```

## Data

Stats are current through Portugal's opening 2026 World Cup match vs DR Congo (17 June 2026).
