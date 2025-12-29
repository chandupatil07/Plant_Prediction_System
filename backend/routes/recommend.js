import express from 'express';

const router = express.Router();

// POST /api/recommend — expects JSON with e.g. soilPH, moisture, rainfall, etc.
router.post('/', (req, res) => {
  const { soilPH, moisture, avgTempC, expectedRainfallMM } = req.body;

  // Simple rule-based logic for demo — replace with ML or DB logic later
  const suggestions = [];

  if (soilPH != null) {
    if (soilPH >= 6.0 && soilPH <= 7.5) {
      suggestions.push({ crop: 'Wheat', score: 0.8 });
      suggestions.push({ crop: 'Rice', score: 0.6 });
    } else if (soilPH < 6.0) {
      suggestions.push({ crop: 'Groundnut', score: 0.7 });
    } else {
      suggestions.push({ crop: 'Cotton', score: 0.7 });
    }
  }

  if (expectedRainfallMM != null) {
    if (expectedRainfallMM >= 120) {
      suggestions.unshift({ crop: 'Rice', score: 0.9 });
    } else if (expectedRainfallMM < 50) {
      suggestions.unshift({ crop: 'Bajra', score: 0.85 });
    }
  }

  if (suggestions.length === 0) {
    suggestions.push({ crop: 'Maize', score: 0.5 });
    suggestions.push({ crop: 'Wheat', score: 0.4 });
  }

  // Return top 3 crops
  const top = suggestions.slice(0, 3);
  return res.json({ recommendations: top });
});

export default router;
