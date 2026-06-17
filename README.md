# CurrencyAtlas 🌍💱

An interactive, glassmorphic financial dashboard that visualizes global currency performance over a 10-year timeframe (2016–2026). Users can analyze the appreciation or depreciation of currencies relative to different global anchors (USD, EUR, GBP, JPY, CHF, etc.) on an interactive choropleth world map and inspect detailed historical charts.

🚀 **Live Local Server**: [http://localhost:5173/](http://localhost:5173/)

---

## ✨ Features

* **Interactive World Map**: A responsive choropleth map built using `react-simple-maps` (with offline TopoJSON). Countries color-code dynamically:
  * 💚 **Green (Appreciating)**: Gained value relative to the base currency (> +3%).
  * 💛 **Amber (Stable)**: Retained steady value (-3% to +3%).
  * ❤️ **Red (Depreciating)**: Lost value relative to the base currency (< -3%).
* **Custom SVG Line Charting**: A lightweight, responsive SVG line chart that draws price paths with smooth gradient area fills. Includes an interactive vertical cursor (crosshair) tracking the exact date and exchange rate on mouse hover.
* **Timeline Autoplay**: An animation control panel to play/pause the timeline. Watch the world map recolor in real-time as economic cycles unfold quarter-by-quarter.
* **Volatility Analytics**: Automatically calculates and rates the currency's fluctuation rating (Low, Moderate, High) over the selected timeframe.
* **Top Performers Lists**: Instantly displays the top 5 appreciated and depreciated currencies to highlight macroeconomic outliers.
* **Comprehensive Search & Filter**: Instantly search countries or currency codes (e.g. typing "TRY" or "Turkey" highlights Turkey and dims the rest of the map).

---

## 📈 Calculations & Logic

To compute performance accurately, all rates are expressed as **Units of Country Currency per 1 Unit of Base Currency**. 

If $B$ is the selected base anchor and $C$ is the country currency, the exchange rate at time $t$ is:
$$E_{C/B}(t) = \frac{R_C(t)}{R_B(t)}$$
*(where $R(t)$ represents the raw currency rate relative to USD).*

The value of currency $C$ in terms of $B$ is:
$$V_C(t) = \frac{1}{E_{C/B}(t)} = \frac{R_B(t)}{R_C(t)}$$

Thus, the net percentage change in value over the timeframe $[t_{start}, t_{end}]$ is:
$$\Delta\% = \left( \frac{R_B(t_{end}) \cdot R_C(t_{start})}{R_B(t_{start}) \cdot R_C(t_{end})} - 1 \right) \times 100\%$$

This formula mathematically ensures that currency appreciation results in a positive percentage (Green) and depreciation in a negative percentage (Red).

---

## 🛠️ Technology Stack

* **Framework**: React 19 + Vite (JavaScript)
* **Map Visuals**: `react-simple-maps` + `d3-scale`
* **Icons**: `lucide-react`
* **Styling**: Vanilla CSS (glassmorphism design language with modern variables)
* **Map Topology**: Standard 1:110m TopoJSON (hosted locally in `/public` for offline speed and reliability)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation
1. Clone this repository to your local machine.
2. Open your terminal in the project directory and install the dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
   *(Note: `--legacy-peer-deps` is used to bypass peer dependency conflicts between React 19 and react-simple-maps safely).*

### Running Locally
To launch the Vite development server, run:
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser to view the application.

### Production Build
To build the application for deployment, run:
```bash
npm run build
```
This compiles the code into optimized, static assets inside the `/dist` directory.

---

## 📂 Project Structure

```text
├── public/
│   └── world-110m.json        # Locally hosted TopoJSON map topology
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── DashboardStats.jsx # Top/Bottom performers list panels
│   │   ├── DetailsPanel.jsx   # Selected country sidebar with SVG line chart
│   │   └── WorldMap.jsx       # Composable SVG World Map with hover tooltips
│   ├── data/
│   │   └── currencyData.js    # Historical currency database
│   ├── App.jsx                # App orchestrator & state manager
│   ├── index.css              # Glassmorphic CSS design system
│   └── main.jsx               # Entrypoint file
├── index.html                 # Main template index file
├── package.json
└── README.md                  # Project documentation
```

---

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).

## Screenshots
<img width="1920" height="918" alt="image" src="https://github.com/user-attachments/assets/76b93c12-d446-4b68-9710-cab362936342" />
<img width="1920" height="918" alt="image" src="https://github.com/user-attachments/assets/8626fe56-2447-41e1-bcdf-8a5be3b3743d" />
<img width="1920" height="921" alt="image" src="https://github.com/user-attachments/assets/698da9d8-e95c-4840-8b32-e244e25e3a8b" />

