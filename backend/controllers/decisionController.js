export const getDailyDecision = async (req, res) => {
  res.json({
    weather: {
      city: "Pune",
      temperature: 32,
      humidity: 68,
      condition: "Cloudy",
    },
    decision: {
      actions: [
        "No irrigation needed today",
        "Apply fertilizer after 3 days",
      ],
      alerts: [
        "High humidity – watch for fungal disease",
      ],
    },
  });
};
