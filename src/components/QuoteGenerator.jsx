
import { useState, useEffect } from 'react';
import { quotesAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import './QuoteGenerator.css';

const QuoteGenerator = () => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchQuote = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await quotesAPI.getRandom();
      setQuote(response.data);
    } catch (err) {
      setError('Failed to fetch quote. Please try again.');
      setQuote(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="quotes-container">
      <h2>Motivational Quotes</h2>
      <p className="quotes-subtitle">Get inspired with daily motivation</p>
      
      <button 
        onClick={fetchQuote} 
        disabled={loading}
        className="new-quote-button"
      >
        New Quote
      </button>

      {loading && <LoadingSpinner />}
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {quote && !loading && (
        <div className="quote-card">
          <div className="quote-text">"{quote.text}"</div>
          <div className="quote-author">- {quote.author}</div>
        </div>
      )}
    </div>
  );
};

export default QuoteGenerator;