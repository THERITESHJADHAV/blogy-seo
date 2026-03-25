/**
 * Traffic Prediction Model
 * Simple ML-like prediction based on keyword difficulty, search volume, and SEO score
 */

function predictTraffic(keywordDifficulty, searchVolume, seoScore = 75) {
  // Normalize inputs
  const kd = Math.max(1, Math.min(100, keywordDifficulty));
  const sv = Math.max(10, searchVolume);
  const seo = Math.max(0, Math.min(100, seoScore));

  // Position estimation based on SEO score and keyword difficulty
  const difficultyFactor = 1 - (kd / 100);
  const qualityFactor = seo / 100;
  const positionScore = (difficultyFactor * 0.4 + qualityFactor * 0.6);

  // Estimated position (1-100)
  let estimatedPosition;
  if (positionScore > 0.8) estimatedPosition = Math.ceil(Math.random() * 3) + 1;
  else if (positionScore > 0.6) estimatedPosition = Math.ceil(Math.random() * 5) + 3;
  else if (positionScore > 0.4) estimatedPosition = Math.ceil(Math.random() * 10) + 5;
  else estimatedPosition = Math.ceil(Math.random() * 30) + 10;

  // CTR based on position (approximate Google CTR curve)
  const ctrByPosition = {
    1: 0.316, 2: 0.241, 3: 0.187, 4: 0.131, 5: 0.095,
    6: 0.062, 7: 0.044, 8: 0.033, 9: 0.028, 10: 0.025
  };
  const ctr = ctrByPosition[Math.min(10, estimatedPosition)] || (0.025 / (estimatedPosition / 10));

  // Monthly traffic estimate
  const estimatedMonthlyTraffic = Math.round(sv * ctr);

  // Revenue potential (assuming $0.05 per visit for Indian market)
  const revenuePerVisit = 0.05;
  const estimatedRevenue = parseFloat((estimatedMonthlyTraffic * revenuePerVisit).toFixed(2));

  // Growth projection (6 months)
  const growthProjection = [];
  let currentTraffic = Math.round(estimatedMonthlyTraffic * 0.1); // Start at 10%
  for (let month = 1; month <= 6; month++) {
    const growthRate = 1 + (0.3 * (1 - month / 12)); // Decreasing growth rate
    currentTraffic = Math.round(currentTraffic * growthRate);
    currentTraffic = Math.min(currentTraffic, estimatedMonthlyTraffic * 1.2);
    growthProjection.push({
      month,
      traffic: currentTraffic,
      label: `Month ${month}`
    });
  }

  return {
    keyword_difficulty: kd,
    search_volume: sv,
    seo_score: seo,
    estimated_position: estimatedPosition,
    estimated_ctr: parseFloat((ctr * 100).toFixed(2)),
    estimated_monthly_traffic: estimatedMonthlyTraffic,
    estimated_monthly_revenue: estimatedRevenue,
    growth_projection: growthProjection,
    confidence: positionScore > 0.6 ? 'high' : positionScore > 0.3 ? 'medium' : 'low'
  };
}

module.exports = { predictTraffic };
