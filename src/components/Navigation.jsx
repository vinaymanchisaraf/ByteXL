import './Navigation.css';

const Navigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'all', label: 'Dashboard' },
    { id: 'weather', label: 'Weather' },
    { id: 'currency', label: 'Currency' },
    { id: 'quotes', label: 'Quotes' },
  ];

  return (
    <nav className="navigation">
      <h1 className="app-title">InfoHub</h1>
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;