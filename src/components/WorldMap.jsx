import React, { useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { countries, currencies } from "../data/currencyData";

// Local path to TopoJSON file
const geoUrl = "/world-110m.json";

export default function WorldMap({
  selectedCountryId,
  onSelectCountry,
  baseCurrencyCode,
  startIdx,
  endIdx,
  searchQuery
}) {
  const [tooltip, setTooltip] = useState({ show: false, content: "", x: 0, y: 0 });

  // Calculate appreciation/depreciation of a currency relative to the base currency
  const getPerformancePct = (country) => {
    const currCode = country.currencyCode;
    const curr = currencies[currCode];
    const base = currencies[baseCurrencyCode];
    if (!curr || !base) return 0;

    const startRateC = curr.history[startIdx];
    const endRateC = curr.history[endIdx];
    const startRateB = base.history[startIdx];
    const endRateB = base.history[endIdx];

    // Formula: ( (RateB_end * RateC_start) / (RateB_start * RateC_end) - 1 ) * 100
    const pct = ((endRateB * startRateC) / (startRateB * endRateC) - 1) * 100;
    return parseFloat(pct.toFixed(2));
  };

  // Color mapper based on performance
  const getCountryColor = (pct, isSelected) => {
    if (pct === null || pct === undefined || isNaN(pct)) return "#1e293b";

    if (isSelected) {
      return "#6366f1"; // Highlight selected country in theme primary color
    }

    // Stable range: -3% to +3%
    if (pct >= -3 && pct <= 3) {
      return "rgba(245, 158, 11, 0.45)"; // Soft Amber/Yellow
    }

    if (pct > 3) {
      // Appreciation (Green) - Intensify color up to 25% change
      const intensity = Math.min(1, (pct - 3) / 22);
      return `rgba(16, 185, 129, ${0.35 + intensity * 0.65})`;
    } else {
      // Depreciation (Red) - Intensify color down to -25% change
      const intensity = Math.min(1, (Math.abs(pct) - 3) / 22);
      return `rgba(244, 63, 94, ${0.35 + intensity * 0.65})`;
    }
  };

  const handleMouseEnter = (geo, event) => {
    const countryInfo = countries.find(c => c.id === geo.id);
    if (!countryInfo) {
      setTooltip({
        show: true,
        content: <div className="hover-bubble"><span className="title">{geo.properties.name}</span><span className="details">No currency data</span></div>,
        x: event.clientX,
        y: event.clientY
      });
      return;
    }

    const pct = getPerformancePct(countryInfo);
    const curr = currencies[countryInfo.currencyCode];
    
    let changeText = "";
    let changeClass = "";
    
    if (pct >= -3 && pct <= 3) {
      changeText = `Stable (${pct > 0 ? "+" : ""}${pct}%)`;
      changeClass = "change stable";
    } else if (pct > 3) {
      changeText = `Appreciated (+${pct}%)`;
      changeClass = "change up";
    } else {
      changeText = `Depreciated (${pct}%)`;
      changeClass = "change down";
    }

    setTooltip({
      show: true,
      content: (
        <div className="hover-bubble">
          <span className="title">{countryInfo.flag} {countryInfo.name}</span>
          <span className="details">
            Currency: {curr.name} ({curr.code})
          </span>
          <span className={changeClass}>{changeText}</span>
        </div>
      ),
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseMove = (event) => {
    setTooltip(prev => ({
      ...prev,
      x: event.clientX,
      y: event.clientY
    }));
  };

  const handleMouseLeave = () => {
    setTooltip({ show: false, content: "", x: 0, y: 0 });
  };

  return (
    <div className="map-wrapper" style={{ width: "100%", height: "100%" }}>
      <ComposableMap
        projectionConfig={{
          rotate: [-10, 0, 0],
          scale: 145
        }}
        style={{ width: "100%", height: "100%" }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              // Exclude Antarctica from visualization (keeps dashboard clean)
              if (geo.id === "010" || geo.properties.name === "Antarctica") return null;

              const countryInfo = countries.find(c => c.id === geo.id);
              
              // Apply search filter (if search query exists)
              const matchesSearch = searchQuery
                ? (countryInfo && countryInfo.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
                  (countryInfo && countryInfo.currencyCode.toLowerCase().includes(searchQuery.toLowerCase())) ||
                  geo.properties.name.toLowerCase().includes(searchQuery.toLowerCase())
                : true;

              const pct = countryInfo ? getPerformancePct(countryInfo) : null;
              const isSelected = selectedCountryId === geo.id;
              
              // Muted opacity if it doesn't match search query
              const opacity = matchesSearch ? 1 : 0.15;
              const fill = getCountryColor(pct, isSelected);

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onMouseEnter={(e) => handleMouseEnter(geo, e)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => countryInfo && onSelectCountry(countryInfo)}
                  className="geography-path"
                  style={{
                    default: {
                      fill: fill,
                      stroke: isSelected ? "#ffffff" : "rgba(15, 23, 42, 0.4)",
                      strokeWidth: isSelected ? 1.5 : 0.5,
                      opacity: opacity,
                      outline: "none"
                    },
                    hover: {
                      fill: isSelected ? "#6366f1" : fill,
                      stroke: "#ffffff",
                      strokeWidth: 1.0,
                      opacity: opacity,
                      outline: "none"
                    },
                    pressed: {
                      fill: "#6366f1",
                      stroke: "#ffffff",
                      strokeWidth: 1.0,
                      opacity: opacity,
                      outline: "none"
                    }
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {tooltip.show && (
        <div
          className="map-tooltip"
          style={{
            position: "fixed",
            left: tooltip.x + 15,
            top: tooltip.y + 15,
            pointerEvents: "none"
          }}
        >
          {tooltip.content}
        </div>
      )}
    </div>
  );
}
