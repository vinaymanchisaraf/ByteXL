
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Weather API
export const weatherAPI = {
  getWeather: (city) => api.get(`/weather?city=${city}`),
};

// Currency API
export const currencyAPI = {
  convert: (amount, from = 'INR', to = 'USD') => 
    api.get(`/currency/convert?amount=${amount}&from=${from}&to=${to}`),
};

// Quotes API
export const quotesAPI = {
  getRandom: () => api.get('/quotes/random'),
};

export default api;