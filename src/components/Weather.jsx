
import { useState } from 'react';
import { weatherAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import './Weather.css';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await weatherAPI.getWeather(city);
      setWeather(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch weather data');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <h2>Weather Information</h2>
      
      <form onSubmit={handleSubmit} className="weather-form">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          className="weather-input"
        />
        <button type="submit" disabled={loading} className="weather-button">
          Get Weather
        </button>
      </form>

      {loading && <LoadingSpinner />}
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {weather && !loading && (
        <div className="weather-card">
          <div className="weather-header">
            <h3>{weather.city}, {weather.country}</h3>
            {weather.icon && (
              <img 
                src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} 
                alt={weather.description}
              />
            )}
          </div>
          <div className="weather-details">
            <p className="temperature">{weather.temperature}°C</p>
            <p className="description">{weather.description}</p>
            <div className="weather-stats">
              <span>Humidity: {weather.humidity}%</span>
              <span>Wind: {weather.windSpeed} m/s</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;