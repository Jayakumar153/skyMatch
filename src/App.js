import React, { useState, useEffect } from "react";
import "./App.css";

const API_KEY = "f89ca4db0c327d25cc605c7a4c8ca970";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";

const Icons = {
  sunny: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z" />
    </svg>
  ),
  rainy: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M17.66 7.93L12 2.27 6.34 7.93c-3.12 3.12-3.12 8.19 0 11.31C7.9 20.8 9.95 21.58 12 21.58c2.05 0 4.1-.78 5.66-2.34 3.12-3.12 3.12-8.19 0-11.31zM12 19.59c-1.6 0-3.11-.62-4.24-1.76C6.62 16.69 6 15.19 6 13.59s.62-3.11 1.76-4.24L12 5.1v14.49z" />
    </svg>
  ),
  cloudy: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
    </svg>
  ),
  humidity: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  wind: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M14.5 17c0 1.65-1.35 3-3 3s-3-1.35-3-3h2c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1H2v-2h9.5c1.65 0 3 1.35 3 3zM19 6.5C19 4.57 17.43 3 15.5 3S12 4.57 12 6.5h2c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S17.33 8 16.5 8H2v2h14.5c1.93 0 3.5-1.57 3.5-3.5zm-.5 4.5H2v2h16.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5v2c1.93 0 3.5-1.57 3.5-3.5S20.43 11 18.5 11z" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
  heartOutline: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
    </svg>
  ),
};

function App() {
  const [city, setCity] = useState("");
  const [city1, setCity1] = useState("");
  const [city2, setCity2] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [weather1, setWeather1] = useState(null);
  const [weather2, setWeather2] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions1, setSuggestions1] = useState([]);
  const [suggestions2, setSuggestions2] = useState([]);

  useEffect(() => {
    const savedCities = JSON.parse(
      localStorage.getItem("favoriteCities") || "[]"
    );
    setFavorites(savedCities);
  }, []);

  const fetchWeatherData = async (city) => {
    try {
      const response = await fetch(
        `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`
      );
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setError("");
      return data;
    } catch (error) {
      setError("City not found or network error");
      return null;
    }
  };

  const handleSearch = async () => {
    const data = await fetchWeatherData(city);
    setWeatherData(data);
  };

  const handleSearchInput = async (e) => {
    const value = e.target.value;
    setCity(value);

    if (value.length > 2) {
      setIsLoading(true);
      try {
        const response = await fetch(
          `${GEO_URL}?q=${value}&limit=5&appid=${API_KEY}`
        );
        const data = await response.json();
        setSuggestions(
          data.map((item) => ({
            name: item.name,
            state: item.state,
            country: item.country,
          }))
        );
      } catch (error) {
        setSuggestions([]);
      }
      setIsLoading(false);
    } else {
      setSuggestions([]);
    }
  };

  const handleCity1Input = async (e) => {
    const value = e.target.value;
    setCity1(value);

    if (value.length > 2) {
      try {
        const response = await fetch(
          `${GEO_URL}?q=${value}&limit=5&appid=${API_KEY}`
        );
        const data = await response.json();
        setSuggestions1(
          data.map((item) => ({
            name: item.name,
            state: item.state,
            country: item.country,
          }))
        );
      } catch (error) {
        setSuggestions1([]);
      }
    } else {
      setSuggestions1([]);
    }
  };

  const handleCity2Input = async (e) => {
    const value = e.target.value;
    console.log("value 1", value);
    setCity2(value);

    if (value.length > 2) {
      try {
        const response = await fetch(
          `${GEO_URL}?q=${value}&limit=5&appid=${API_KEY}`
        );
        const data = await response.json();
        setSuggestions2(
          data.map((item) => ({
            name: item.name,
            state: item.state,
            country: item.country,
          }))
        );
      } catch (error) {
        setSuggestions2([]);
      }
    } else {
      setSuggestions2([]);
    }
  };

  const handleCompare = async () => {
    setIsLoading(true);
    try {
      const [data1, data2] = await Promise.all([
        fetchWeatherData(city1),
        fetchWeatherData(city2),
      ]);
      setWeather1(data1);
      setWeather2(data2);
      setError("");
    } catch (error) {
      setError("Failed to compare cities. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveCity = () => {
    if (!favorites.includes(city) && weatherData) {
      const newFavorites = [...favorites, city];
      setFavorites(newFavorites);
      localStorage.setItem("favoriteCities", JSON.stringify(newFavorites));
    }
  };

  const handleRemove = (cityToRemove) => {
    const updatedFavorites = favorites.filter((c) => c !== cityToRemove);
    setFavorites(updatedFavorites);
    localStorage.setItem("favoriteCities", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="app">
      <h1 className="app-title">SkyMatch</h1>
      <div className="container">
        <div className="search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search for a city..."
              value={city}
              onChange={handleSearchInput}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            {suggestions.length > 0 && (
              <div className="suggestions">
                {suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="suggestion-item"
                    onClick={() => {
                      setCity(suggestion.name);
                      setSuggestions([]);
                      handleSearch();
                    }}
                  >
                    {suggestion.name}
                    {suggestion.state && (
                      <span className="suggestion-state">
                        , {suggestion.state}
                      </span>
                    )}
                    <span className="suggestion-country">
                      , {suggestion.country}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button onClick={handleSearch}>Search</button>
        </div>

        {error && <div className="error">{error}</div>}

        {weatherData && (
          <div className="weather-card">
            <div className="weather-header">
              <h2>{weatherData.name}</h2>
              <button
                className={`save-btn ${
                  favorites.includes(city) ? "active" : ""
                }`}
                onClick={handleSaveCity}
              >
                {favorites.includes(city) ? Icons.heart : Icons.heartOutline}
              </button>
            </div>
            <div className="weather-body">
              <div className="weather-icon">
                {weatherData.weather[0].main.toLowerCase().includes("rain")
                  ? Icons.rainy
                  : weatherData.weather[0].main.toLowerCase().includes("cloud")
                  ? Icons.cloudy
                  : Icons.sunny}
              </div>
              <div className="temperature">
                {Math.round(weatherData.main.temp)}°
              </div>
              <div className="weather-desc">
                {weatherData.weather[0].description}
              </div>
              <div className="weather-stats">
                <div className="stat">
                  {Icons.humidity}
                  <span>{weatherData.main.humidity}%</span>
                </div>
                <div className="stat">
                  {Icons.wind}
                  <span>{weatherData.wind.speed} m/s</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="comparison-section">
          <h2>Compare Cities</h2>
          <div className="comparison-inputs">
            {/* City 1 input with suggestions */}
            <div className="search-container">
              <input
                type="text"
                placeholder="First City"
                value={city1}
                onChange={handleCity1Input}
              />
              {suggestions1.length > 0 && (
                <div className="suggestions">
                  {suggestions1.map((suggestion, index) => (
                    <div
                      key={index}
                      className="suggestion-item"
                      onClick={() => {
                        setCity1(suggestion.name);
                        setSuggestions1([]);
                      }}
                    >
                      {suggestion.name}
                      {suggestion.state && (
                        <span className="suggestion-state">
                          , {suggestion.state}
                        </span>
                      )}
                      <span className="suggestion-country">
                        , {suggestion.country}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* City 2 input with suggestions */}
            <div className="search-container">
              <input
                type="text"
                placeholder="Second City"
                value={city2}
                onChange={handleCity2Input}
              />
              {suggestions2.length > 0 && (
                <div className="suggestions">
                  {suggestions2.map((suggestion, index) => (
                    <div
                      key={index}
                      className="suggestion-item"
                      onClick={() => {
                        setCity2(suggestion.name);
                        setSuggestions2([]);
                      }}
                    >
                      {suggestion.name}
                      {suggestion.state && (
                        <span className="suggestion-state">
                          , {suggestion.state}
                        </span>
                      )}
                      <span className="suggestion-country">
                        , {suggestion.country}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={handleCompare}
              disabled={!city1 || !city2 || isLoading}
            >
              {isLoading ? "Comparing..." : "Compare"}
            </button>
          </div>

          {error && <div className="error">{error}</div>}

          {weather1 && weather2 && (
            <div className="comparison-cards">
              <div className="weather-card">
                <h2>{weather1.name}</h2>
                <div className="weather-body">
                  <div className="weather-icon">
                    {weather1.weather[0].main.toLowerCase().includes("rain")
                      ? Icons.rainy
                      : weather1.weather[0].main.toLowerCase().includes("cloud")
                      ? Icons.cloudy
                      : Icons.sunny}
                  </div>
                  <div className="temperature">
                    {Math.round(weather1.main.temp)}°
                  </div>
                  <div className="weather-desc">
                    {weather1.weather[0].description}
                  </div>
                  <div className="weather-stats">
                    <div className="stat">
                      {Icons.humidity}
                      <span>{weather1.main.humidity}%</span>
                    </div>
                    <div className="stat">
                      {Icons.wind}
                      <span>{weather1.wind.speed} m/s</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="weather-card">
                <h2>{weather2.name}</h2>
                <div className="weather-body">
                  <div className="weather-icon">
                    {weather2.weather[0].main.toLowerCase().includes("rain")
                      ? Icons.rainy
                      : weather2.weather[0].main.toLowerCase().includes("cloud")
                      ? Icons.cloudy
                      : Icons.sunny}
                  </div>
                  <div className="temperature">
                    {Math.round(weather2.main.temp)}°
                  </div>
                  <div className="weather-desc">
                    {weather2.weather[0].description}
                  </div>
                  <div className="weather-stats">
                    <div className="stat">
                      {Icons.humidity}
                      <span>{weather2.main.humidity}%</span>
                    </div>
                    <div className="stat">
                      {Icons.wind}
                      <span>{weather2.wind.speed} m/s</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>                                   

        {favorites.length > 0 && (
          <div className="favorites-section">
            <h2 className="fav-label">Favorite Cities</h2>
            <div className="favorites-list">
              {favorites.map((city) => (
                <div key={city} className="favorite-item">
                  <span>{city}</span>
                  <button onClick={() => handleRemove(city)}>
                    {Icons.heart}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
