import { CAREER_TOTALS, MATCHES, TOURNAMENTS, UPCOMING_MATCHES, KNOCKOUT_SCENARIOS } from '../data/stats.js';

/**
 * Weighted prediction model using career rates, age decay, opponent strength,
 * and recent tournament form.
 */
export class RonaldoPredictor {
  constructor() {
    this.completedMatches = MATCHES.filter((m) => m.date <= '2026-06-18');
    this.careerGoalRate = CAREER_TOTALS.goals / CAREER_TOTALS.appearances;
    this.careerAssistRate = CAREER_TOTALS.assists / CAREER_TOTALS.appearances;
    this.recentGoalRate = this.#recentGoalRate(3);
    this.ageFactor = this.#ageFactor(41);
  }

  #recentGoalRate(tournamentCount) {
    const recent = TOURNAMENTS.filter((t) => t.year < 2026).slice(-tournamentCount);
    const goals = recent.reduce((s, t) => s + t.goals, 0);
    const apps = recent.reduce((s, t) => s + t.appearances, 0);
    return apps > 0 ? goals / apps : this.careerGoalRate;
  }

  #ageFactor(age) {
    const peakAge = 33;
    if (age <= peakAge) return 1.0;
    const decline = (age - peakAge) * 0.06;
    return Math.max(0.35, 1 - decline);
  }

  #stageMultiplier(stage) {
    const map = {
      Group: 1.0,
      'Round of 32': 0.95,
      'Round of 16': 0.9,
      'Quarter-final': 0.85,
      'Semi-final': 0.8,
      Final: 0.75,
    };
    return map[stage] ?? 1.0;
  }

  #minutesExpectation(stage, opponentStrength) {
    const base = 78;
    const stageAdj = stage === 'Group' ? 5 : -8;
    const strengthAdj = opponentStrength > 0.75 ? -10 : 5;
    return Math.min(90, Math.max(55, base + stageAdj + strengthAdj));
  }

  predictMatch(match) {
    const baseRate =
      this.careerGoalRate * 0.35 +
      this.recentGoalRate * 0.45 +
      (this.careerGoalRate * this.ageFactor) * 0.2;

    const opponentAdj = 1 - match.opponentStrength * 0.25;
    const stageAdj = this.#stageMultiplier(match.stage);
    const expectedGoals = baseRate * opponentAdj * stageAdj * this.ageFactor;

    const goalProb = 1 - Math.exp(-expectedGoals * 1.4);
    const assistProb = Math.min(0.35, this.careerAssistRate * opponentAdj * 0.8);
    const minutes = this.#minutesExpectation(match.stage, match.opponentStrength);
    const xG = +(expectedGoals * 0.92).toFixed(2);

    return {
      ...match,
      predictedGoals: +expectedGoals.toFixed(2),
      predictedAssists: +(this.careerAssistRate * opponentAdj * stageAdj * 0.7).toFixed(2),
      goalProbability: +Math.min(0.85, goalProb).toFixed(2),
      assistProbability: +assistProb.toFixed(2),
      expectedMinutes: Math.round(minutes),
      expectedXG: xG,
      confidence: this.#confidence(match),
      rating: this.#matchRating(expectedGoals, minutes),
    };
  }

  #confidence(match) {
    const sampleSize = this.completedMatches.length;
    const base = Math.min(0.9, 0.55 + sampleSize * 0.015);
    const unknownOpponent = match.opponentStrength < 0.5 ? -0.08 : 0;
    return +(base + unknownOpponent).toFixed(2);
  }

  #matchRating(expectedGoals, minutes) {
    const score = expectedGoals * 3 + (minutes / 90) * 1.5;
    if (score >= 2.5) return { label: 'Likely impact', tier: 'high' };
    if (score >= 1.5) return { label: 'Moderate impact', tier: 'medium' };
    return { label: 'Limited impact', tier: 'low' };
  }

  predictUpcoming() {
    return UPCOMING_MATCHES.map((m) => this.predictMatch(m));
  }

  predictKnockout() {
    return KNOCKOUT_SCENARIOS.map((scenario) => {
      const synthetic = {
        date: '2026-07+',
        opponent: `Avg ${scenario.stage} opponent`,
        stage: scenario.stage,
        opponentStrength: scenario.avgOpponentStrength,
        venue: 'TBD',
        portugalWinProb: scenario.probability,
      };
      const prediction = this.predictMatch(synthetic);
      return {
        ...prediction,
        advancementProbability: scenario.probability,
      };
    });
  }

  predictTournamentTotals() {
    const upcoming = this.predictUpcoming();
    const knockout = this.predictKnockout();

    const groupGoals = upcoming.reduce((s, m) => s + m.predictedGoals, 0);
    const groupAssists = upcoming.reduce((s, m) => s + m.predictedAssists, 0);

    let koGoals = 0;
    let koAssists = 0;
    let expectedKoGames = 0;

    knockout.forEach((k) => {
      expectedKoGames += k.advancementProbability;
      koGoals += k.predictedGoals * k.advancementProbability;
      koAssists += k.predictedAssists * k.advancementProbability;
    });

    const current2026 = TOURNAMENTS.find((t) => t.year === 2026);
    const totalGoals = current2026.goals + groupGoals + koGoals;
    const totalAssists = current2026.assists + groupAssists + koAssists;
    const totalApps = current2026.appearances + upcoming.length + expectedKoGames;

    return {
      remainingGroupGoals: +groupGoals.toFixed(2),
      remainingGroupAssists: +groupAssists.toFixed(2),
      expectedKnockoutGoals: +koGoals.toFixed(2),
      expectedKnockoutAssists: +koAssists.toFixed(2),
      projectedTournamentGoals: +totalGoals.toFixed(1),
      projectedTournamentAssists: +totalAssists.toFixed(1),
      projectedAppearances: +totalApps.toFixed(1),
      projectedCareerGoals: +(CAREER_TOTALS.goals + groupGoals + koGoals).toFixed(1),
      willScoreAt6thWorldCup: +(1 - Math.exp(-totalGoals)).toFixed(2),
    };
  }

  getTrends() {
    const byTournament = TOURNAMENTS.map((t) => ({
      year: t.year,
      goalsPerGame: +(t.goals / t.appearances).toFixed(2),
      minutesPerGoal: t.goals > 0 ? Math.round(t.minutes / t.goals) : null,
      age: t.age,
    }));

    const scoringRateByAge = byTournament.map((t) => ({
      age: t.age,
      rate: t.goalsPerGame,
    }));

    return {
      byTournament,
      scoringRateByAge,
      peakTournament: byTournament.reduce((best, t) =>
        t.goalsPerGame > best.goalsPerGame ? t : best
      ),
      currentStreak: this.#scoringStreak(),
    };
  }

  #scoringStreak() {
    const reversed = [...this.completedMatches].reverse();
    let streak = 0;
    for (const m of reversed) {
      if (m.goals > 0) streak++;
      else break;
    }
    return streak;
  }
}
