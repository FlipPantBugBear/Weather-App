import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "6bca5306f5f61c2fafc903398338e9d1"; // 🔴 Replace with your real key

  const fetchWeather = async () => {
    if (!city) return;

    try {
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        throw new Error("City not found");
      }

      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  return (
    <div className="app-container">

      {/* LEFT CARD */}
      <div className="card">
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>Search</button>
        </div>

        {error && <p>{error}</p>}

        {weather && (
          <>
            <h2>{weather.name}</h2>

            <div className="big-temp">
              {weather.main.temp}°
            </div>

            <p>{weather.weather[0].description}</p>
            <p className="small-text">
              Min: {weather.main.temp_min}° | Max: {weather.main.temp_max}°
            </p>
          </>
        )}
      </div>

      {/* RIGHT CARD */}
      {weather && (
        <div className="card">
          <h3>Details</h3>

          <p className="small-text">
            Feels Like: {weather.main.feels_like}°
          </p>

          <p className="small-text">
            Humidity: {weather.main.humidity}%
          </p>

          <p className="small-text">
            Wind Speed: {weather.wind.speed} m/s
          </p>

          <p className="small-text">
            Pressure: {weather.main.pressure} hPa
          </p>
        </div>
      )}

    </div>
  );
}

export default App;