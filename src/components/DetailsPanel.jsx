import React, { useState, useRef, useEffect } from "react";
import { TrendingUp, TrendingDown, Minus, Info, Activity } from "lucide-react";
import { currencies, dates } from "../data/currencyData";

export default function DetailsPanel({
  selectedCountry,
  baseCurrencyCode,
  startIdx,
  endIdx
}) {
  const [hoveredPoint, setHoveredPoint] = useState(null); // { index, rate, date, x, y }
  const svgRef = useRef(null);

  // Clear hover state when selected country or timeframe changes
  useEffect(() => {
    setHoveredPoint(null);
  }, [selectedCountry, baseCurrencyCode, startIdx, endIdx]);

  if (!selectedCountry) {
    return (
      <div className="details-panel glass-panel fade-in">
        <div className="empty-details-state">
          <Info size={40} className="text-muted" />
          <div>
            <h3>No Country Selected</h3>
            <p style={{ marginTop: "4px" }}>Click on any country on the world map to view its currency performance and historical exchange rate charts.</p>
          </div>
        </div>
      </div>
    );
  }

  const countryCurrCode = selectedCountry.currencyCode;
  const curr = currencies[countryCurrCode];
  const base = currencies[baseCurrencyCode];

  if (!curr || !base) {
    return (
      <div className="details-panel glass-panel fade-in">
        <div className="empty-details-state">
          <Info size={40} />
          <div>
            <h3>Data Unavailable</h3>
            <p>We don't have currency rates mapped for {selectedCountry.name}.</p>
          </div>
        </div>
      </div>
    );
  }

  // Get active range dates
  const activeDates = dates.slice(startIdx, endIdx + 1);
  
  // Calculate exchange rates for active timeframe: 1 Base = X Country units
  // Rate_C/B(t) = Rate_C(t) / Rate_B(t)
  const rates = [];
  for (let i = startIdx; i <= endIdx; i++) {
    const rateC = curr.history[i];
    const rateB = base.history[i];
    // Exchange rate of country currency per unit of base currency
    const rate = rateC / rateB;
    rates.push(rate);
  }

  const startRate = rates[0];
  const endRate = rates[rates.length - 1];
  
  // Net performance calculation:
  // (Value of Country Currency in Base Currency at End / Value in Base at Start) - 1
  // Value is 1 / Rate. So (Rate_start / Rate_end - 1) * 100
  const netChangePct = ((startRate / endRate) - 1) * 100;
  
  const minRate = Math.min(...rates);
  const maxRate = Math.max(...rates);
  
  // Calculate Volatility: Average percentage variation between quarters
  const variations = [];
  for (let i = 1; i < rates.length; i++) {
    const prev = rates[i - 1];
    const current = rates[i];
    if (prev > 0) {
      variations.push(Math.abs((current - prev) / prev));
    }
  }
  const avgVariation = variations.length > 0 
    ? variations.reduce((a, b) => a + b, 0) / variations.length 
    : 0;

  let volatilityRating = "Low";
  let volatilityClass = "stable";
  if (avgVariation > 0.08) {
    volatilityRating = "High";
    volatilityClass = "down";
  } else if (avgVariation > 0.02) {
    volatilityRating = "Moderate";
    volatilityClass = "stable";
  } else {
    volatilityRating = "Low";
    volatilityClass = "up";
  }

  // SVG dimensions for chart drawing
  const width = 320;
  const height = 180;
  const paddingX = 20;
  const paddingY = 20;

  // Map exchange rates to SVG points
  const points = rates.map((rate, idx) => {
    const x = paddingX + (idx / (rates.length - 1)) * (width - 2 * paddingX);
    let y;
    if (maxRate === minRate) {
      y = height / 2;
    } else {
      y = height - paddingY - ((rate - minRate) / (maxRate - minRate)) * (height - 2 * paddingY);
    }
    return { x, y, rate, date: activeDates[idx], index: idx };
  });

  // Create SVG path string for line
  const linePath = points.reduce((path, p, idx) => {
    return path + `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)} `;
  }, "");

  // Create SVG path string for gradient area under the line
  const areaPath = linePath 
    ? `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${(height - paddingY).toFixed(2)} L ${points[0].x.toFixed(2)} ${(height - paddingY).toFixed(2)} Z` 
    : "";

  // Handle SVG hover interaction (mapping mouse coordinate to nearest data point)
  const handleMouseMove = (event) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    
    // Relative mouse X position inside paddings
    const relX = (mouseX - paddingX) / (width - 2 * paddingX);
    const index = Math.max(0, Math.min(rates.length - 1, Math.round(relX * (rates.length - 1))));
    
    const p = points[index];
    setHoveredPoint({
      index: p.index,
      rate: p.rate,
      date: p.date,
      x: p.x,
      y: p.y
    });
  };

  const handleMouseLeave = () => {
    setHoveredPoint(null);
  };

  // Determine performance color & icon
  let isAppreciated = netChangePct > 3;
  let isStable = netChangePct >= -3 && netChangePct <= 3;
  let perfClass = "stable";
  let perfText = "Stable";
  let PerfIcon = Minus;

  if (isAppreciated) {
    perfClass = "up";
    perfText = "Appreciated";
    PerfIcon = TrendingUp;
  } else if (!isStable) {
    perfClass = "down";
    perfText = "Depreciated";
    PerfIcon = TrendingDown;
  }

  // Display value for exchange rates (avoiding hyperinflated numbers cluttering space)
  const formatRateValue = (val) => {
    if (val >= 1000) return val.toLocaleString(undefined, { maximumFractionDigits: 1 });
    if (val >= 10) return val.toFixed(2);
    if (val >= 0.1) return val.toFixed(4);
    return val.toFixed(6);
  };

  return (
    <div className="details-panel glass-panel fade-in">
      <div className="detail-header">
        <span className="detail-flag">{selectedCountry.flag}</span>
        <div className="detail-title">
          <h3>{selectedCountry.name}</h3>
          <p>
            {curr.name} ({curr.code})
          </p>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className={`performance-badge ${perfClass}`}>
          <PerfIcon size={16} />
          <span>{perfText} ({netChangePct > 0 ? "+" : ""}{netChangePct.toFixed(2)}%)</span>
        </div>
        <div style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: 500 }}>
          vs {baseCurrencyCode}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Start Exchange Rate</div>
          <div className="stat-value">
            {formatRateValue(startRate)} <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{curr.code}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">End Exchange Rate</div>
          <div className="stat-value">
            {formatRateValue(endRate)} <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{curr.code}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Min Exchange Rate</div>
          <div className="stat-value">
            {formatRateValue(minRate)} <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{curr.code}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Max Exchange Rate</div>
          <div className="stat-value">
            {formatRateValue(maxRate)} <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{curr.code}</span>
          </div>
        </div>
      </div>

      <div className="stat-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Activity size={14} className={`text-${volatilityClass}`} />
          <div className="stat-label" style={{ margin: 0 }}>Volatility Rating</div>
        </div>
        <div className={`performance-badge ${volatilityClass}`} style={{ padding: "4px 8px", fontSize: "11px" }}>
          {volatilityRating}
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-header">
          <h4>Historical Trend</h4>
          <span style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: 700 }}>
            1 {baseCurrencyCode} = X {curr.code}
          </span>
        </div>

        <div className="svg-chart-wrapper">
          <svg
            ref={svgRef}
            className="chart-svg"
            viewBox={`0 0 ${width} ${height}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grid Line */}
            <line 
              x1={paddingX} 
              y1={height - paddingY} 
              x2={width - paddingX} 
              y2={height - paddingY} 
              stroke="rgba(255, 255, 255, 0.05)" 
              strokeWidth="1.5" 
            />

            {/* Area under the line */}
            <path d={areaPath} fill="url(#chartGradient)" />

            {/* Line Path */}
            <path d={linePath} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />

            {/* Hover Interactions */}
            {hoveredPoint && (
              <>
                {/* Vertical cursor indicator */}
                <line
                  x1={hoveredPoint.x}
                  y1={paddingY}
                  x2={hoveredPoint.x}
                  y2={height - paddingY}
                  className="chart-cursor-line"
                />

                {/* Glowing hover circle */}
                <circle
                  cx={hoveredPoint.x}
                  cy={hoveredPoint.y}
                  r="7"
                  className="chart-data-point-glow"
                />
                
                {/* Core hover circle */}
                <circle
                  cx={hoveredPoint.x}
                  cy={hoveredPoint.y}
                  r="4.5"
                  className="chart-data-point"
                />
              </>
            )}
          </svg>

          {/* Floating Hover Legend card */}
          {hoveredPoint ? (
            <div className="chart-hover-data">
              <span className="hover-date">{hoveredPoint.date}</span>
              <span className="hover-value">{formatRateValue(hoveredPoint.rate)}</span>
            </div>
          ) : (
            <div className="chart-hover-data" style={{ opacity: 0.6 }}>
              <span className="hover-date">Hover chart to explore</span>
            </div>
          )}
        </div>

        <div className="chart-xAxis">
          <span>{activeDates[0]}</span>
          <span>{activeDates[activeDates.length - 1]}</span>
        </div>
      </div>
    </div>
  );
}
