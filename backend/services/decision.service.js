import { getWeatherByCity } from "./weather.service.js";
import { farmingRules } from "../utils/rules.js";

export const getDailyDecision = async (city) => {
  const weather = await getWeatherByCity(city);
  const decision = farmingRules(weather);

  return {
    weather,
    decision,
    generatedAt: new Date(),
  };
};
