export const farmingRules = (weather) => {
  let actions = [];
  let alerts = [];

  // 🌧 Rain logic
  if (weather.condition === "Rain") {
    actions.push("Do NOT water today");
  } else {
    actions.push("Water plant if soil is dry");
  }

  // 💧 Humidity logic
  if (weather.humidity > 70) {
    alerts.push("High humidity – fungal disease risk");
  }

  // 🌬 Wind logic
  if (weather.windSpeed > 5) {
    alerts.push("High wind – avoid spraying pesticides");
  }

  // 🔥 Temperature logic
  if (weather.temperature > 35) {
    alerts.push("High temperature – water in evening only");
  }

  return {
    actions,
    alerts,
  };
};
