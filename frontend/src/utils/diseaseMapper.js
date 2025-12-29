export function mapPrediction(prediction, confidence, diseaseDB) {
  // Confidence threshold
  if (confidence < 0.6) {
    return "uncertain";
  }

  // Healthy detection
  if (prediction.endsWith("___healthy")) {
    return "healthy";
  }

  // Exact disease match
  if (diseaseDB[prediction]) {
    return prediction;
  }

  // Fallback
  return "unknown";
}
