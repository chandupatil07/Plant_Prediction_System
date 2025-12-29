import { useEffect, useState } from "react";
import { getDailyDecision } from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getDailyDecision().then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="p-6 grid gap-6">
      <h1 className="text-2xl font-bold">🌱 Smart Farming Dashboard</h1>

      <div className="bg-white shadow p-4 rounded">
        <h2 className="font-semibold">🌦 Weather</h2>
        <p>City: {data.weather.city}</p>
        <p>Temperature: {data.weather.temperature}°C</p>
        <p>Humidity: {data.weather.humidity}%</p>
        <p>Condition: {data.weather.condition}</p>
      </div>

      <div className="bg-green-50 shadow p-4 rounded">
        <h2 className="font-semibold">✅ Today's Actions</h2>
        <ul>
          {data.decision.actions.map((a, i) => (
            <li key={i}>• {a}</li>
          ))}
        </ul>
      </div>

      <div className="bg-yellow-50 shadow p-4 rounded">
        <h2 className="font-semibold">⚠ Alerts</h2>
        <ul>
          {data.decision.alerts.map((a, i) => (
            <li key={i}>• {a}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
