import React, { useState, useEffect } from "react";
import { Globe, Search, Play, Pause, RotateCcw, Calendar, TrendingUp } from "lucide-react";
import WorldMap from "./components/WorldMap";
import DetailsPanel from "./components/DetailsPanel";
import DashboardStats from "./components/DashboardStats";
import { dates, countries } from "./data/currencyData";

export default function App() {
  const [baseCurrency, setBaseCurrency] = useState("USD");
  const [startIdx, setStartIdx] = useState(0);
  const [endIdx, setEndIdx] = useState(dates.length - 1);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  // Quick timeframe filters
  const applyQuickTimeframe = (years) => {
    setIsPlaying(false);
    const end = dates.length - 1;
    let start = end - (years * 4); // 4 quarters per year
    if (start < 0) start = 0;
    
    setStartIdx(start);
    setEndIdx(end);
  };

  // Play animation effect
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setEndIdx((prevEnd) => {
          if (prevEnd >= dates.length - 1) {
            setIsPlaying(false);
            return prevEnd;
          }
          return prevEnd + 1;
        });
      }, 600); // transition every 600ms
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Reset animation/timeframe
  const handleReset = () => {
    setIsPlaying(false);
    setStartIdx(0);
    setEndIdx(dates.length - 1);
  };

  // Start play animation
  const handlePlayToggle = () => {
    if (endIdx === dates.length - 1) {
      // If at end, wrap back to start and play
      setEndIdx(startIdx + 1 >= dates.length ? startIdx : startIdx + 1);
    }
    setIsPlaying(!isPlaying);
  };

  // Select country handler
  const handleSelectCountry = (country) => {
    setSelectedCountry(country);
    
    // Auto scroll to detail panel on smaller screens
    if (window.innerWidth <= 1024) {
      document.querySelector(".details-panel")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Safe handler for dropdown index bounds
  const handleStartIdxChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setStartIdx(val);
    if (val >= endIdx) {
      setEndIdx(Math.min(dates.length - 1, val + 1));
    }
  };

  const handleEndIdxChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setEndIdx(val);
    if (val <= startIdx) {
      setStartIdx(Math.max(0, val - 1));
    }
  };

  return (
    <div className="app-container">
      {/* Dashboard Header */}
      <header className="glass-panel fade-in">
        <div className="brand-section">
          <h1>
            <Globe size={28} className="text-primary" style={{ color: "var(--primary)" }} />
            CURRENCY ATLAS
          </h1>
          <p>Global Exchange Rate Performance & Appreciation / Depreciation Tracker</p>
        </div>

        <div className="controls-section">
          {/* Search bar */}
          <div className="control-group">
            <label>Search</label>
            <div className="search-wrapper">
              <Search className="search-icon" size={16} />
              <input
                type="text"
                placeholder="Country or Currency..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Base Currency selection */}
          <div className="control-group">
            <label>Base Anchor</label>
            <div className="select-wrapper">
              <select
                value={baseCurrency}
                onChange={(e) => setBaseCurrency(e.target.value)}
                className="custom-select"
              >
                <option value="USD">US Dollar (USD)</option>
                <option value="EUR">Euro (EUR)</option>
                <option value="GBP">British Pound (GBP)</option>
                <option value="JPY">Japanese Yen (JPY)</option>
                <option value="CHF">Swiss Franc (CHF)</option>
                <option value="CNY">Chinese Yuan (CNY)</option>
                <option value="INR">Indian Rupee (INR)</option>
                <option value="CAD">Canadian Dollar (CAD)</option>
                <option value="AUD">Australian Dollar (AUD)</option>
              </select>
            </div>
          </div>

          {/* Start date selection */}
          <div className="control-group">
            <label>From</label>
            <div className="select-wrapper">
              <select
                value={startIdx}
                onChange={handleStartIdxChange}
                className="custom-select"
              >
                {dates.map((date, idx) => (
                  <option key={date} value={idx}>
                    {date}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* End date selection */}
          <div className="control-group">
            <label>To</label>
            <div className="select-wrapper">
              <select
                value={endIdx}
                onChange={handleEndIdxChange}
                className="custom-select"
              >
                {dates.map((date, idx) => (
                  <option key={date} value={idx}>
                    {date}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Reset / Timeframe Helpers */}
          <div className="control-group" style={{ justifyContent: "flex-end" }}>
            <div style={{ display: "flex", gap: 8, height: "38px", alignItems: "flex-end" }}>
              <button
                onClick={handleReset}
                className="custom-select"
                style={{ padding: "8px 12px", display: "flex", alignItems: "center", gap: 6 }}
                title="Reset Timeframe"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Interface */}
      <div className="main-content">
        {/* Map Panel */}
        <div className="glass-panel map-panel fade-in">
          <div className="map-header">
            <div className="map-title-area">
              <h2>Exchange Rate Movement relative to {baseCurrency}</h2>
              <p>
                Visualizing changes from <span style={{ color: "var(--text-primary)", fontWeight: 700 }}>{dates[startIdx]}</span> to <span style={{ color: "var(--text-primary)", fontWeight: 700 }}>{dates[endIdx]}</span>
              </p>
            </div>

            {/* Legend card */}
            <div className="legend-card">
              <span className="legend-title">Performance Legend</span>
              <div className="legend-items">
                <div className="legend-item">
                  <div className="legend-color" style={{ backgroundColor: "rgba(16, 185, 129, 0.9)" }}></div>
                  <span>Appreciating (&gt;3%)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ backgroundColor: "rgba(245, 158, 11, 0.7)" }}></div>
                  <span>Stable (-3% to 3%)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ backgroundColor: "rgba(244, 63, 94, 0.9)" }}></div>
                  <span>Depreciating (&lt;-3%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map SVG render */}
          <WorldMap
            selectedCountryId={selectedCountry ? selectedCountry.id : null}
            onSelectCountry={handleSelectCountry}
            baseCurrencyCode={baseCurrency}
            startIdx={startIdx}
            endIdx={endIdx}
            searchQuery={searchQuery}
          />

          {/* Play Animation bar at bottom of map */}
          <div 
            style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center", 
              paddingTop: 16, 
              borderTop: "1px solid var(--panel-border)",
              marginTop: 12,
              flexWrap: "wrap",
              gap: 16
            }}
          >
            {/* Quick timeframe presets */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>Presets:</span>
              <div className="timeframe-buttons">
                <button 
                  onClick={() => applyQuickTimeframe(10)} 
                  className={`timeframe-btn ${startIdx === 0 && endIdx === dates.length - 1 ? 'active' : ''}`}
                >
                  All (10Y)
                </button>
                <button 
                  onClick={() => applyQuickTimeframe(5)} 
                  className={`timeframe-btn ${startIdx === dates.length - 1 - 20 && endIdx === dates.length - 1 ? 'active' : ''}`}
                >
                  5 Years
                </button>
                <button 
                  onClick={() => applyQuickTimeframe(3)} 
                  className={`timeframe-btn ${startIdx === dates.length - 1 - 12 && endIdx === dates.length - 1 ? 'active' : ''}`}
                >
                  3 Years
                </button>
                <button 
                  onClick={() => applyQuickTimeframe(1)} 
                  className={`timeframe-btn ${startIdx === dates.length - 1 - 4 && endIdx === dates.length - 1 ? 'active' : ''}`}
                >
                  1 Year
                </button>
              </div>
            </div>

            {/* Animation controls */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: 600 }}>
                {isPlaying ? "Playing timeline..." : "Timeline Playback:"}
              </span>
              <button
                onClick={handlePlayToggle}
                className="custom-select"
                style={{ 
                  padding: "6px 16px", 
                  display: "flex", 
                  alignItems: "center", 
                  gap: 8,
                  backgroundColor: isPlaying ? "var(--color-down-glow)" : "var(--primary-glow)",
                  borderColor: isPlaying ? "var(--color-down)" : "var(--primary)",
                  color: isPlaying ? "var(--color-down)" : "var(--text-primary)"
                }}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlaying ? "Pause" : "Play Trend"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Details Panel */}
        <DetailsPanel
          selectedCountry={selectedCountry}
          baseCurrencyCode={baseCurrency}
          startIdx={startIdx}
          endIdx={endIdx}
        />
      </div>

      {/* Extreme Performers Lists */}
      <DashboardStats
        baseCurrencyCode={baseCurrency}
        startIdx={startIdx}
        endIdx={endIdx}
        onSelectCountry={handleSelectCountry}
      />
    </div>
  );
}
