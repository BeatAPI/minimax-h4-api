/**
 * Zero-key BeatAPI cost estimator for MiniMax H4 (live baseline: minimax-h3).
 */
export const PRICING = [
  {
    "tier": "480p (minimax-h3)",
    "rate": 0.02,
    "note": "$0.16 per 8s clip"
  },
  {
    "tier": "768p (minimax-h3)",
    "rate": 0.03,
    "note": "$0.24 per 8s clip"
  },
  {
    "tier": "1080p (minimax-h3)",
    "rate": 0.047,
    "note": "$0.376 per 8s clip"
  },
  {
    "tier": "2K (minimax-h3)",
    "rate": 0.05,
    "note": "$0.40 per 8s clip (up to 15s)"
  }
];

export function estimateCost(tierIndex = 0, units = 8) {
  const row = PRICING[tierIndex] ?? PRICING[0];
  return {
    tier: row.tier,
    unit: "second",
    units,
    rateUsd: row.rate,
    totalUsd: Number((row.rate * units).toFixed(4)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const units = Number(process.argv[2] || 8);
  console.table(PRICING.map((_, i) => estimateCost(i, units)));
}
