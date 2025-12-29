import axios from "axios";

const API_KEY = "20f505b57ac6312d42352e3547fedc4c";

export const getWeatherByCity = async (city = "Pune") => {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  const response = await axios.get(url);

  const data = response.data;

  return {
    temperature: data.main.temp,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    condition: data.weather[0].main,
    city: data.name,
  };
};
