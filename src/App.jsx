import { useState } from 'react';
import Navigation from './components/Navigation';
import Weather from './components/Weather';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('all');

  const renderContent = () => {
    if (activeTab === 'all') {
      return (
        <div className="dashboard">
          <div className="dashboard-row">
            <div className="dashboard-card">
              <Weather />
            </div>
            <div className="dashboard-card">
              <CurrencyConverter />
            </div>
          </div>
          <div className="dashboard-row">
            <div className="dashboard-card full-width">
              <QuoteGenerator />
            </div>
          </div>
        </div>
      );
    }

    // Single component view
    switch (activeTab) {
      case 'weather':
        return (
          <div className="single-view">
            <Weather />
          </div>
        );
      case 'currency':
        return (
          <div className="single-view">
            <CurrencyConverter />
          </div>
        );
      case 'quotes':
        return (
          <div className="single-view">
            <QuoteGenerator />
          </div>
        );
      default:
        return (
          <div className="single-view">
            <Weather />
          </div>
        );
    }
  };

  return (
    <div className="app">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;