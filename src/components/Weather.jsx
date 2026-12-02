import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export default function Weather() {
  const [city, setCity] = useState(() => {
    try { return JSON.parse(localStorage.getItem("city") || '""'); } catch { return ""; }
  });
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { localStorage.setItem("city", JSON.stringify(city)); }, [city]);

  useEffect(() => {
    if (city && API_KEY) searchWeather(city);
  // Load a previously searched city once when the view opens.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function searchWeather(value = city) {
    const query = value.trim();
    if (!query) { setError("Enter a city to see the current weather."); setWeather(null); return; }
    if (!API_KEY) { setError("Weather is not configured yet. Add VITE_OPENWEATHER_API_KEY to your deployment settings."); return; }
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message === "city not found" ? "We couldn't find that city. Check the spelling and try again." : "Weather data is temporarily unavailable.");
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message || "Couldn't connect to the weather service. Check your connection and try again.");
    } finally { setLoading(false); }
  }

  return (
    <section className="search-bar">
      <div className="section-heading"><span className="eyebrow">LIVE CONDITIONS</span><h1>Weather</h1><p>Get a quick read on the weather wherever you’re headed.</p></div>
      <form className="top-rect" onSubmit={(event) => { event.preventDefault(); searchWeather(); }}>
        <input type="text" placeholder="Enter a city" aria-label="City name" value={city} onChange={(event) => setCity(event.target.value)} />
        <button type="submit" disabled={loading}>{loading ? "Checking…" : "Search"}</button>
      </form>
      {weather && <div className="temp-box">
        <div className="weather-place"><span>{weather.name}, {weather.sys.country}</span><span className="weather-icon">☀</span></div>
        <div className="weather-temperature">{Math.round(weather.main.temp)}<span>°C</span></div>
        <p className="weather-description">{weather.weather[0].description}</p>
        <div className="weather-details"><div><span>FEELS LIKE</span><strong>{Math.round(weather.main.feels_like)}°C</strong></div><div><span>HUMIDITY</span><strong>{weather.main.humidity}%</strong></div><div><span>WIND</span><strong>{Math.round(weather.wind?.speed ?? 0)} m/s</strong></div></div>
      </div>}
      {error && <p className="inline-error" role="status">{error}</p>}
    </section>
  );
}
