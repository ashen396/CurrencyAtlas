import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { countries, currencies } from "../data/currencyData";

export default function DashboardStats({
  baseCurrencyCode,
  startIdx,
  endIdx,
  onSelectCountry
}) {
  
  // Aggregate unique currencies and associate them with a representative country
  const getUniqueCurrencyPerformances = () => {
    const seen = new Set();
    const unique = [];

    // Filter countries for unique currencies
    for (const country of countries) {
      if (!seen.has(country.currencyCode)) {
        seen.add(country.currencyCode);
        unique.push(country);
      }
    }

    const base = currencies[baseCurrencyCode];
    if (!base) return [];

    // Calculate percentage change relative to base currency
    return unique.map(country => {
      const curr = currencies[country.currencyCode];
      if (!curr) return null;

      const startRateC = curr.history[startIdx];
      const endRateC = curr.history[endIdx];
      const startRateB = base.history[startIdx];
      const endRateB = base.history[endIdx];

      // Exchange rate of country currency per unit of base currency
      const startRate = startRateC / startRateB;
      const endRate = endRateC / endRateB;

      // Net performance: (Value_end / Value_start) - 1 where Value = 1/Rate
      // Pct = (startRate / endRate - 1) * 100
      const pct = ((startRate / endRate) - 1) * 100;

      return {
        ...country,
        currencyName: curr.name,
        pct: parseFloat(pct.toFixed(2))
      };
    }).filter(Boolean);
  };

  const allPerformances = getUniqueCurrencyPerformances();

  // Exclude the base currency itself (0% change) from being shown in extreme lists
  const filteredPerformances = allPerformances.filter(item => item.currencyCode !== baseCurrencyCode);

  // Top 5 appreciated currencies (highest positive change)
  const topAppreciated = [...filteredPerformances]
    .filter(item => item.pct > 0.1) // Only show actual appreciation
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 5);

  // Top 5 depreciated currencies (lowest negative change)
  const topDepreciated = [...filteredPerformances]
    .filter(item => item.pct < -0.1) // Only show actual depreciation
    .sort((a, b) => a.pct - b.pct)
    .slice(0, 5);

  return (
    <div className="dashboard-stats-panel">
      {/* Top 5 Appreciated */}
      <div className="glass-panel stats-column appreciators fade-in">
        <h3>
          <TrendingUp size={18} />
          Top 5 Appreciated
        </h3>
        <div className="perf-list">
          {topAppreciated.length > 0 ? (
            topAppreciated.map(item => (
              <div
                key={item.id}
                className="perf-list-item"
                onClick={() => onSelectCountry(item)}
              >
                <div className="perf-item-left">
                  <span className="perf-item-flag">{item.flag}</span>
                  <div>
                    <span className="perf-item-code">{item.currencyCode}</span>
                    <span className="perf-item-name" style={{ marginLeft: 8 }}>
                      ({item.name})
                    </span>
                  </div>
                </div>
                <div className="perf-item-change plus">
                  +{item.pct.toFixed(1)}%
                </div>
              </div>
            ))
          ) : (
            <div style={{ padding: "16px", color: "var(--text-muted)", fontSize: "13px", textAlign: "center" }}>
              No appreciating currencies in this timeframe.
            </div>
          )}
        </div>
      </div>

      {/* Top 5 Depreciated */}
      <div className="glass-panel stats-column depreciators fade-in">
        <h3>
          <TrendingDown size={18} />
          Top 5 Depreciated
        </h3>
        <div className="perf-list">
          {topDepreciated.length > 0 ? (
            topDepreciated.map(item => (
              <div
                key={item.id}
                className="perf-list-item"
                onClick={() => onSelectCountry(item)}
              >
                <div className="perf-item-left">
                  <span className="perf-item-flag">{item.flag}</span>
                  <div>
                    <span className="perf-item-code">{item.currencyCode}</span>
                    <span className="perf-item-name" style={{ marginLeft: 8 }}>
                      ({item.name})
                    </span>
                  </div>
                </div>
                <div className="perf-item-change minus">
                  {item.pct.toFixed(1)}%
                </div>
              </div>
            ))
          ) : (
            <div style={{ padding: "16px", color: "var(--text-muted)", fontSize: "13px", textAlign: "center" }}>
              No depreciating currencies in this timeframe.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
