
import { useState } from 'react';
import { currencyAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import './CurrencyConverter.css';

const CurrencyConverter = () => {
  const [amount, setAmount] = useState('');
  const [fromCurrency] = useState('INR');
  const [toCurrency, setToCurrency] = useState('USD');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const currencies = [
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
  ];

  const handleConvert = async (e) => {
    e.preventDefault();
    
    if (!amount || isNaN(amount) || amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await currencyAPI.convert(amount, fromCurrency, toCurrency);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to convert currency');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="converter-container">
      <h2>Currency Converter</h2>
      <p className="subtitle">Convert Indian Rupees (INR) to other currencies</p>
      
      <form onSubmit={handleConvert} className="converter-form">
        <div className="input-group">
          <label>Amount in INR:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            step="0.01"
            min="0"
            className="amount-input"
          />
        </div>
        
        <div className="input-group">
          <label>Convert to:</label>
          <select 
            value={toCurrency} 
            onChange={(e) => setToCurrency(e.target.value)}
            className="currency-select"
          >
            {currencies.map(currency => (
              <option key={currency.code} value={currency.code}>
                {currency.name} ({currency.code})
              </option>
            ))}
          </select>
        </div>
        
        <button type="submit" disabled={loading} className="convert-button">
          Convert
        </button>
      </form>

      {loading && <LoadingSpinner />}
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {result && !loading && (
        <div className="result-card">
          <h3>Conversion Result</h3>
          <p className="conversion-rate">
            1 INR = {result.conversionRate} {result.toCurrency}
          </p>
          <p className="converted-amount">
            {result.originalAmount} INR = {result.convertedAmount} {result.toCurrency}
          </p>
          <p className="last-updated">
            Rates are for reference only
          </p>
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;