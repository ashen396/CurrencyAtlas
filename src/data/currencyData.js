// Historical Currency Data & Country Mappings (2016 Q1 - 2026 Q1)

// 41 quarters from 2016 Q1 to 2026 Q1
export const dates = [
  "2016 Q1", "2016 Q2", "2016 Q3", "2016 Q4",
  "2017 Q1", "2017 Q2", "2017 Q3", "2017 Q4",
  "2018 Q1", "2018 Q2", "2018 Q3", "2018 Q4",
  "2019 Q1", "2019 Q2", "2019 Q3", "2019 Q4",
  "2020 Q1", "2020 Q2", "2020 Q3", "2020 Q4",
  "2021 Q1", "2021 Q2", "2021 Q3", "2021 Q4",
  "2022 Q1", "2022 Q2", "2022 Q3", "2022 Q4",
  "2023 Q1", "2023 Q2", "2023 Q3", "2023 Q4",
  "2024 Q1", "2024 Q2", "2024 Q3", "2024 Q4",
  "2025 Q1", "2025 Q2", "2025 Q3", "2025 Q4",
  "2026 Q1"
];

// Helper for deterministic random values based on seed (sum of string character codes)
function getDeterministicRandom(seedStr) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed += seedStr.charCodeAt(i);
  }
  return function() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

// Generate history for minor currencies
function generateHistory(code, startRate, endRate, trendType) {
  const history = [];
  const rand = getDeterministicRandom(code);
  
  for (let i = 0; i < dates.length; i++) {
    const t = i / (dates.length - 1);
    let rate = startRate + (endRate - startRate) * t;
    
    // Add realistic fluctuations
    let noise = 0;
    if (trendType === 'volatile_depreciate') {
      noise = Math.sin(t * Math.PI * 4) * (startRate * 0.12) + (rand() - 0.5) * (startRate * 0.08);
    } else if (trendType === 'stable') {
      noise = Math.sin(t * Math.PI * 6) * (startRate * 0.02) + (rand() - 0.5) * (startRate * 0.01);
    } else if (trendType === 'appreciate') {
      noise = Math.sin(t * Math.PI * 3) * (startRate * 0.03) + (rand() - 0.5) * (startRate * 0.02);
    } else { // default 'depreciate'
      noise = Math.sin(t * Math.PI * 3) * (startRate * 0.06) + (rand() - 0.5) * (startRate * 0.03);
    }
    
    rate += noise;
    history.push(parseFloat(Math.max(0.0001, rate).toFixed(4)));
  }
  return history;
}

// Map of currencies and their histories relative to USD (1 USD = X Units)
const currencyDatabase = {
  USD: {
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    history: Array(41).fill(1.0)
  },
  EUR: {
    code: "EUR",
    name: "Euro",
    symbol: "€",
    history: [
      0.91, 0.89, 0.90, 0.93, 
      0.94, 0.89, 0.85, 0.83, 
      0.82, 0.84, 0.86, 0.88, 
      0.89, 0.90, 0.88, 0.86, 
      0.82, 0.84, 0.88, 0.88, 
      0.83, 0.85, 0.86, 0.88, 
      0.92, 0.94, 0.98, 1.01, 
      0.96, 0.93, 0.92, 0.93, 
      0.92, 0.91, 0.92, 0.92, 
      0.93, 0.91, 0.92, 0.92, 
      0.93
    ]
  },
  GBP: {
    code: "GBP",
    name: "British Pound",
    symbol: "£",
    history: [
      0.70, 0.71, 0.77, 0.81, 
      0.80, 0.78, 0.76, 0.74, 
      0.72, 0.74, 0.76, 0.78, 
      0.77, 0.79, 0.81, 0.76, 
      0.78, 0.80, 0.81, 0.76, 
      0.73, 0.72, 0.72, 0.73, 
      0.74, 0.76, 0.82, 0.88, 
      0.83, 0.81, 0.79, 0.79, 
      0.79, 0.78, 0.79, 0.79, 
      0.78, 0.77, 0.78, 0.78, 
      0.79
    ]
  },
  JPY: {
    code: "JPY",
    name: "Japanese Yen",
    symbol: "¥",
    history: [
      115.4, 108.2, 102.4, 109.8, 
      113.6, 111.1, 111.0, 112.9, 
      108.2, 109.1, 111.1, 113.6, 
      109.6, 108.1, 107.0, 108.7, 
      108.9, 107.6, 106.1, 104.5, 
      106.2, 109.8, 110.1, 113.7, 
      116.3, 129.5, 138.4, 144.7, 
      132.8, 133.0, 144.3, 149.3, 
      141.0, 151.3, 160.9, 143.0, 
      153.2, 151.5, 156.4, 155.0, 
      158.2
    ]
  },
  TRY: {
    code: "TRY",
    name: "Turkish Lira",
    symbol: "₺",
    history: [
      2.92, 2.90, 2.96, 3.52, 
      3.63, 3.52, 3.56, 3.79, 
      3.96, 4.42, 4.60, 6.01, 
      5.42, 5.61, 5.75, 5.95, 
      6.55, 6.85, 7.45, 7.72, 
      7.43, 8.28, 8.52, 9.60, 
      13.5, 14.6, 17.2, 18.5, 
      18.7, 19.0, 20.8, 26.8, 
      27.4, 29.1, 32.2, 32.8, 
      34.0, 34.3, 34.1, 34.2, 
      34.5
    ]
  },
  ARS: {
    code: "ARS",
    name: "Argentine Peso",
    symbol: "$",
    history: [
      14.5, 14.8, 15.2, 15.8, 
      15.6, 16.2, 17.5, 18.6, 
      20.2, 25.1, 38.2, 37.8, 
      38.5, 42.4, 57.3, 59.8, 
      62.4, 68.5, 76.1, 82.6, 
      85.5, 91.3, 98.1, 102.5, 
      110.6, 125.2, 147.3, 177.1, 
      185.0, 209.0, 260.0, 350.0, 
      808.0, 825.0, 875.0, 915.0, 
      950.0, 980.0, 995.0, 1010.0, 
      1030.0
    ]
  },
  CHF: {
    code: "CHF",
    name: "Swiss Franc",
    symbol: "CHF",
    history: [
      0.99, 0.98, 0.97, 1.02, 
      1.00, 0.96, 0.96, 0.97, 
      0.95, 0.98, 0.99, 0.98, 
      0.97, 1.00, 0.99, 0.97, 
      0.96, 0.95, 0.92, 0.89, 
      0.91, 0.91, 0.92, 0.92, 
      0.92, 0.94, 0.96, 0.98, 
      0.92, 0.92, 0.90, 0.88, 
      0.84, 0.87, 0.90, 0.87, 
      0.89, 0.88, 0.87, 0.87, 
      0.88
    ]
  },
  INR: {
    code: "INR",
    name: "Indian Rupee",
    symbol: "₹",
    history: [
      67.2, 67.5, 66.8, 67.9, 
      64.9, 64.5, 65.3, 63.9, 
      65.0, 68.5, 72.5, 69.8, 
      69.2, 69.0, 70.8, 71.3, 
      75.4, 75.5, 73.8, 73.1, 
      73.1, 74.3, 74.2, 74.3, 
      75.8, 78.9, 79.9, 82.7, 
      81.8, 82.2, 82.8, 83.1, 
      83.2, 83.4, 83.5, 83.5, 
      83.6, 83.5, 83.6, 83.5, 
      83.7
    ]
  },
  BRL: {
    code: "BRL",
    name: "Brazilian Real",
    symbol: "R$",
    history: [
      3.60, 3.25, 3.25, 3.25, 
      3.15, 3.30, 3.15, 3.30, 
      3.30, 3.80, 4.05, 3.85, 
      3.85, 3.85, 4.15, 4.00, 
      5.20, 5.40, 5.40, 5.20, 
      5.45, 5.35, 5.25, 5.60, 
      4.75, 5.25, 5.40, 5.25, 
      5.20, 5.05, 4.90, 5.00, 
      4.85, 5.00, 5.15, 5.45, 
      5.50, 5.40, 5.35, 5.38, 
      5.45
    ]
  },
  ZAR: {
    code: "ZAR",
    name: "South African Rand",
    symbol: "R",
    history: [
      15.2, 14.8, 14.0, 13.8, 
      13.4, 13.1, 13.5, 12.3, 
      11.8, 13.7, 14.1, 14.4, 
      14.5, 14.1, 15.1, 14.0, 
      17.8, 17.2, 16.7, 14.7, 
      15.0, 14.3, 14.7, 15.9, 
      14.6, 16.3, 18.0, 17.0, 
      17.0, 17.8, 18.9, 18.9, 
      18.3, 18.9, 19.0, 18.1, 
      17.3, 17.5, 17.8, 17.8, 
      18.2
    ]
  },
  MXN: {
    code: "MXN",
    name: "Mexican Peso",
    symbol: "$",
    history: [
      17.5, 18.3, 19.4, 20.6, 
      18.7, 18.1, 18.2, 19.7, 
      18.2, 20.0, 18.7, 19.6, 
      19.4, 19.2, 19.7, 19.3, 
      23.5, 22.2, 22.0, 19.9, 
      20.6, 19.9, 20.3, 20.5, 
      19.9, 20.1, 20.1, 19.5, 
      18.7, 18.1, 17.1, 17.4, 
      17.0, 16.6, 17.2, 18.5, 
      19.2, 18.5, 17.8, 17.9, 
      18.1
    ]
  },
  CNY: {
    code: "CNY",
    name: "Chinese Yuan",
    symbol: "¥",
    history: [
      6.52, 6.65, 6.67, 6.94, 
      6.89, 6.78, 6.64, 6.51, 
      6.28, 6.62, 6.88, 6.88, 
      6.71, 6.87, 7.15, 6.96, 
      7.08, 7.07, 6.79, 6.53, 
      6.57, 6.46, 6.47, 6.37, 
      6.35, 6.70, 7.12, 6.90, 
      6.87, 6.90, 7.25, 7.30, 
      7.10, 7.22, 7.26, 7.10, 
      7.12, 7.18, 7.24, 7.20, 
      7.25
    ]
  },
  SGD: {
    code: "SGD",
    name: "Singapore Dollar",
    symbol: "S$",
    history: [
      1.39, 1.35, 1.36, 1.44, 
      1.40, 1.37, 1.36, 1.32, 
      1.31, 1.37, 1.37, 1.36, 
      1.36, 1.36, 1.38, 1.35, 
      1.42, 1.39, 1.36, 1.32, 
      1.34, 1.33, 1.35, 1.35, 
      1.35, 1.38, 1.41, 1.35, 
      1.33, 1.33, 1.35, 1.34, 
      1.32, 1.34, 1.36, 1.31, 
      1.32, 1.32, 1.33, 1.33, 
      1.34
    ]
  },
  // Pegged to USD at 3.75
  SAR: {
    code: "SAR",
    name: "Saudi Riyal",
    symbol: "SR",
    history: Array(41).fill(3.75)
  },
  // Pegged to USD at 3.6725
  AED: {
    code: "AED",
    name: "UAE Dirham",
    symbol: "د.إ",
    history: Array(41).fill(3.6725)
  },
  // Pegged to USD at 7.80
  HKD: {
    code: "HKD",
    name: "Hong Kong Dollar",
    symbol: "HK$",
    history: Array(41).fill(7.80)
  },
  // Extreme hyperinflation
  VES: {
    code: "VES",
    name: "Venezuelan Bolívar",
    symbol: "Bs.S",
    history: [
      1.0, 1.2, 1.5, 2.0,
      3.2, 5.0, 8.5, 12.0,
      25.0, 60.0, 150.0, 320.0,
      800.0, 1800.0, 4200.0, 9500.0,
      22000.0, 45000.0, 98000.0, 210000.0,
      480000.0, 950000.0, 1800000.0, 2400000.0,
      3200000.0, 4100000.0, 5200000.0, 6800000.0,
      8500000.0, 11000000.0, 15000000.0, 20000000.0,
      25000000.0, 28000000.0, 31000000.0, 33000000.0,
      34500000.0, 35200000.0, 35800000.0, 36000000.0,
      36500000.0
    ]
  }
};

// Programmatic mapping configuration for minor currencies
const minorCurrencyConfigs = [
  { code: "CAD", name: "Canadian Dollar", symbol: "$", start: 1.30, end: 1.36, trend: "stable" },
  { code: "AUD", name: "Australian Dollar", symbol: "$", start: 1.35, end: 1.52, trend: "depreciate" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "$", start: 1.48, end: 1.66, trend: "depreciate" },
  { code: "SEK", name: "Swedish Krona", symbol: "kr", start: 8.4, end: 10.6, trend: "depreciate" },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr", start: 8.2, end: 10.7, trend: "depreciate" },
  { code: "EGP", name: "Egyptian Pound", symbol: "E£", start: 8.8, end: 47.5, trend: "volatile_depreciate" },
  { code: "NGN", name: "Nigerian Naira", symbol: "₦", start: 197.0, end: 1450.0, trend: "volatile_depreciate" },
  { code: "PLN", name: "Polish Zloty", symbol: "zł", start: 3.9, end: 4.0, trend: "stable" },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp", start: 13300, end: 15800, trend: "depreciate" },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", start: 4.1, end: 4.7, trend: "depreciate" },
  { code: "THB", name: "Thai Baht", symbol: "฿", start: 35.5, end: 36.2, trend: "stable" },
  { code: "PHP", name: "Philippine Peso", symbol: "₱", start: 47.0, end: 56.5, trend: "depreciate" },
  { code: "VND", name: "Vietnamese Dong", symbol: "₫", start: 22300, end: 24800, trend: "stable" },
  { code: "UAH", name: "Ukrainian Hryvnia", symbol: "₴", start: 25.5, end: 39.5, trend: "volatile_depreciate" },
  { code: "COP", name: "Colombian Peso", symbol: "$", start: 3000, end: 3950, trend: "volatile_depreciate" },
  { code: "CLP", name: "Chilean Peso", symbol: "$", start: 680, end: 920, trend: "volatile_depreciate" },
  { code: "PEN", name: "Peruvian Sol", symbol: "S/.", start: 3.4, end: 3.7, trend: "stable" },
  { code: "PKR", name: "Pakistani Rupee", symbol: "₨", start: 104, end: 278, trend: "volatile_depreciate" },
  { code: "BDT", name: "Bangladeshi Taka", symbol: "৳", start: 78.5, end: 110.0, trend: "depreciate" },
  { code: "LKR", name: "Sri Lankan Rupee", symbol: "Rs", start: 144.0, end: 300.0, trend: "volatile_depreciate" },
  { code: "CDF", name: "Congolese Franc", symbol: "FC", start: 920, end: 2500, trend: "depreciate" },
  { code: "SOS", name: "Somali Shilling", symbol: "Sh.So.", start: 580, end: 570, trend: "stable" },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh", start: 101.5, end: 130.0, trend: "depreciate" },
  { code: "SDG", name: "Sudanese Pound", symbol: "LS", start: 6.4, end: 600.0, trend: "volatile_depreciate" },
  { code: "HTG", name: "Haitian Gourde", symbol: "G", start: 62.0, end: 132.0, trend: "depreciate" },
  { code: "DOP", name: "Dominican Peso", symbol: "RD$", start: 45.8, end: 58.5, trend: "depreciate" },
  { code: "UYU", name: "Uruguayan Peso", symbol: "$U", start: 31.0, end: 39.5, trend: "depreciate" },
  { code: "BOB", name: "Bolivian Boliviano", symbol: "Bs", start: 6.91, end: 6.91, trend: "stable" },
  { code: "CRC", name: "Costa Rican Colón", symbol: "₡", start: 545, end: 515, trend: "appreciate" },
  { code: "NIO", name: "Nicaraguan Córdoba", symbol: "C$", start: 28.5, end: 36.5, trend: "depreciate" },
  { code: "HNL", name: "Honduran Lempira", symbol: "L", start: 22.5, end: 24.7, trend: "depreciate" },
  { code: "GTQ", name: "Guatemalan Quetzal", symbol: "Q", start: 7.7, end: 7.8, trend: "stable" },
  { code: "GYD", name: "Guyanese Dollar", symbol: "$", start: 206, end: 209, trend: "stable" },
  { code: "SRD", name: "Surinamese Dollar", symbol: "$", start: 4.0, end: 36.0, trend: "depreciate" },
  { code: "JMD", name: "Jamaican Dollar", symbol: "$", start: 121, end: 156, trend: "depreciate" },
  { code: "CUP", name: "Cuban Peso", symbol: "$", start: 24.0, end: 24.0, trend: "stable" },
  { code: "ZWL", name: "Zimbabwean Dollar", symbol: "Z$", start: 360, end: 30000, trend: "volatile_depreciate" },
  { code: "BWP", name: "Botswana Pula", symbol: "P", start: 10.8, end: 13.5, trend: "depreciate" },
  { code: "MRU", name: "Mauritanian Ouguiya", symbol: "UM", start: 35.0, end: 39.5, trend: "depreciate" },
  { code: "GHS", name: "Ghanaian Cedi", symbol: "GH₵", start: 3.8, end: 14.5, trend: "depreciate" },
  { code: "GNF", name: "Guinean Franc", symbol: "FG", start: 7500, end: 8600, trend: "stable" },
  { code: "LRD", name: "Liberian Dollar", symbol: "$", start: 88, end: 190, trend: "depreciate" },
  { code: "SLL", name: "Sierra Leonean Leone", symbol: "Le", start: 5600, end: 22000, trend: "depreciate" },
  { code: "ZMW", name: "Zambian Kwacha", symbol: "ZK", start: 11.0, end: 25.0, trend: "volatile_depreciate" },
  { code: "MWK", name: "Malawian Kwacha", symbol: "MK", start: 680, end: 1700, trend: "depreciate" },
  { code: "MZN", name: "Mozambican Metical", symbol: "MT", start: 48, end: 64, trend: "stable" },
  { code: "AOA", name: "Angolan Kwanza", symbol: "Kz", start: 155, end: 830, trend: "depreciate" },
  { code: "BIF", name: "Burundian Franc", symbol: "FBu", start: 1600, end: 2850, trend: "depreciate" },
  { code: "ILS", name: "Israeli Shekel", symbol: "₪", start: 3.8, end: 3.7, trend: "stable" },
  { code: "MGA", name: "Malagasy Ariary", symbol: "Ar", start: 3100, end: 4500, trend: "depreciate" },
  { code: "GMD", name: "Gambian Dalasi", symbol: "D", start: 41, end: 67, trend: "depreciate" },
  { code: "TND", name: "Tunisian Dinar", symbol: "DT", start: 2.0, end: 3.1, trend: "depreciate" },
  { code: "DZD", name: "Algerian Dinar", symbol: "DA", start: 108, end: 134, trend: "depreciate" },
  { code: "LAK", name: "Lao Kip", symbol: "₭", start: 8100, end: 21000, trend: "volatile_depreciate" },
  { code: "MMK", name: "Myanmar Kyat", symbol: "K", start: 1200, end: 2100, trend: "depreciate" },
  { code: "MNT", name: "Mongolian Tögrög", symbol: "₮", start: 2000, end: 3400, trend: "depreciate" },
  { code: "AFN", name: "Afghan Afghani", symbol: "؋", start: 68.5, end: 71.5, trend: "volatile_stable" },
  { code: "TJS", name: "Tajikistani Somoni", symbol: "SM", start: 7.8, end: 10.9, trend: "depreciate" },
  { code: "KGS", name: "Kyrgyzstani Som", symbol: "som", start: 69, end: 89, trend: "depreciate" },
  { code: "BYN", name: "Belarusian Ruble", symbol: "Br", start: 2.0, end: 3.25, trend: "depreciate" },
  { code: "HUF", name: "Hungarian Forint", symbol: "Ft", start: 280, end: 360, trend: "depreciate" },
  { code: "MDL", name: "Moldovan Leu", symbol: "L", start: 19.5, end: 17.8, trend: "appreciate" },
  { code: "RON", name: "Romanian Leu", symbol: "lei", start: 4.0, end: 4.6, trend: "depreciate" },
  { code: "ALL", name: "Albanian Lek", symbol: "L", start: 122, end: 94, trend: "appreciate" },
  { code: "SBD", name: "Solomon Islands Dollar", symbol: "$", start: 8.0, end: 8.5, trend: "stable" },
  { code: "LKR", name: "Sri Lankan Rupee", symbol: "Rs", start: 144, end: 300, trend: "volatile_depreciate" },
  { code: "TWD", name: "New Taiwan Dollar", symbol: "NT$", start: 32.5, end: 32.2, trend: "stable" },
  { code: "ISK", name: "Icelandic Króna", symbol: "kr", start: 128, end: 138, trend: "stable" },
  { code: "GEL", name: "Georgian Lari", symbol: "₾", start: 2.3, end: 2.7, trend: "stable" },
  { code: "CZK", name: "Czech Koruna", symbol: "Kč", start: 24.3, end: 23.4, trend: "appreciate" },
  { code: "PYG", name: "Paraguayan Guaraní", symbol: "₲", start: 5600, end: 7300, trend: "depreciate" },
  { code: "YER", name: "Yemeni Rial", symbol: "﷼", start: 215, end: 250, trend: "stable" },
  { code: "MAD", name: "Moroccan Dirham", symbol: "DH", start: 9.8, end: 10.1, trend: "stable" },
  { code: "ETB", name: "Ethiopian Birr", symbol: "Br", start: 21, end: 57, trend: "depreciate" },
  { code: "UGX", name: "Ugandan Shilling", symbol: "USh", start: 3350, end: 3800, trend: "depreciate" },
  { code: "RWF", name: "Rwandan Franc", symbol: "FRw", start: 750, end: 1280, trend: "depreciate" },
  { code: "RSD", name: "Serbian Dinar", symbol: "дин.", start: 110, end: 117, trend: "stable" },
  { code: "TTD", name: "Trinidad Dollar", symbol: "TT$", start: 6.6, end: 6.7, trend: "stable" },
  { code: "SSP", name: "South Sudanese Pound", symbol: "SS£", start: 50, end: 1000, trend: "volatile_depreciate" },
  { code: "KZT", name: "Kazakhstani Tenge", symbol: "₸", start: 340, end: 450, trend: "volatile_depreciate" },
  { code: "UZS", name: "Uzbekistani Som", symbol: "so'm", start: 2800, end: 12500, trend: "depreciate" },
  { code: "PGK", name: "Papua New Guinean Kina", symbol: "K", start: 3.0, end: 3.8, trend: "depreciate" },
  { code: "FJD", name: "Fijian Dollar", symbol: "FJ$", start: 2.1, end: 2.2, trend: "stable" },
  { code: "TZS", name: "Tanzanian Shilling", symbol: "TSh", start: 2180, end: 2550, trend: "depreciate" },
  { code: "AMD", name: "Armenian Dram", symbol: "֏", start: 485, end: 395, trend: "appreciate" }
];

// Compile minor currencies into database
minorCurrencyConfigs.forEach(conf => {
  currencyDatabase[conf.code] = {
    code: conf.code,
    name: conf.name,
    symbol: conf.symbol,
    history: generateHistory(conf.code, conf.start, conf.end, conf.trend)
  };
});

// Pegged/Dependent currencies
// 1. West African CFA Franc (pegged to EUR: 1 EUR = 655.957 XOF, so Rate = EUR_Rate * 655.957)
currencyDatabase.XOF = {
  code: "XOF",
  name: "West African CFA Franc",
  symbol: "CFA",
  history: currencyDatabase.EUR.history.map(eurRate => parseFloat((eurRate * 655.957).toFixed(2)))
};

// 2. Central African CFA Franc (pegged to EUR: 1 EUR = 655.957 XAF)
currencyDatabase.XAF = {
  code: "XAF",
  name: "Central African CFA Franc",
  symbol: "FCFA",
  history: currencyDatabase.EUR.history.map(eurRate => parseFloat((eurRate * 655.957).toFixed(2)))
};

// 3. Danish Krone (pegged to EUR at ~7.46)
currencyDatabase.DKK = {
  code: "DKK",
  name: "Danish Krone",
  symbol: "kr",
  history: currencyDatabase.EUR.history.map(eurRate => parseFloat((eurRate * 7.4604).toFixed(4)))
};

// 4. Bulgarian Lev (pegged to EUR at 1.95583)
currencyDatabase.BGN = {
  code: "BGN",
  name: "Bulgarian Lev",
  symbol: "лв",
  history: currencyDatabase.EUR.history.map(eurRate => parseFloat((eurRate * 1.95583).toFixed(4)))
};

// 5. Bosnia Convertible Mark (pegged to EUR at 1.95583)
currencyDatabase.BAM = {
  code: "BAM",
  name: "Convertible Mark",
  symbol: "KM",
  history: currencyDatabase.EUR.history.map(eurRate => parseFloat((eurRate * 1.95583).toFixed(4)))
};

// 6. Macedonia Denar (pegged to EUR at ~61.5)
currencyDatabase.MKD = {
  code: "MKD",
  name: "Macedonian Denar",
  symbol: "ден",
  history: currencyDatabase.EUR.history.map(eurRate => parseFloat((eurRate * 61.5).toFixed(2)))
};

// 7. CFPF Franc (pegged to EUR at 119.33)
currencyDatabase.XPF = {
  code: "XPF",
  name: "CFP Franc",
  symbol: "₣",
  history: currencyDatabase.EUR.history.map(eurRate => parseFloat((eurRate * 119.33).toFixed(2)))
};

// 8. Lesotho Loti (pegged to ZAR at 1:1)
currencyDatabase.LSL = {
  code: "LSL",
  name: "Lesotho Loti",
  symbol: "L",
  history: [...currencyDatabase.ZAR.history]
};

// 9. Namibia Dollar (pegged to ZAR at 1:1)
currencyDatabase.NAD = {
  code: "NAD",
  name: "Namibian Dollar",
  symbol: "N$",
  history: [...currencyDatabase.ZAR.history]
};

// 10. Swaziland Lilangeni (pegged to ZAR at 1:1)
currencyDatabase.SZL = {
  code: "SZL",
  name: "Swazi Lilangeni",
  symbol: "L",
  history: [...currencyDatabase.ZAR.history]
};

// 11. Bhutanese Ngultrum (pegged to INR at 1:1)
currencyDatabase.BTN = {
  code: "BTN",
  name: "Bhutanese Ngultrum",
  symbol: "Nu.",
  history: [...currencyDatabase.INR.history]
};

// 12. Nepalese Rupee (pegged to INR at 1.6:1)
currencyDatabase.NPR = {
  code: "NPR",
  name: "Nepalese Rupee",
  symbol: "₨",
  history: currencyDatabase.INR.history.map(inrRate => parseFloat((inrRate * 1.6).toFixed(2)))
};

// 13. Brunei Dollar (pegged to SGD at 1:1)
currencyDatabase.BND = {
  code: "BND",
  name: "Brunei Dollar",
  symbol: "B$",
  history: [...currencyDatabase.SGD.history]
};

// 14. Falkland Islands Pound (pegged to GBP at 1:1)
currencyDatabase.FKP = {
  code: "FKP",
  name: "Falkland Islands Pound",
  symbol: "£",
  history: [...currencyDatabase.GBP.history]
};

// 15. Belize Dollar (pegged to USD at 2.0)
currencyDatabase.BZD = {
  code: "BZD",
  name: "Belize Dollar",
  symbol: "BZ$",
  history: Array(41).fill(2.00)
};

// 16. Omani Rial (pegged to USD at 0.3845)
currencyDatabase.OMR = {
  code: "OMR",
  name: "Omani Rial",
  symbol: "ر.ع.",
  history: Array(41).fill(0.3845)
};

// 17. Jordanian Dinar (pegged to USD at 0.709)
currencyDatabase.JOD = {
  code: "JOD",
  name: "Jordanian Dinar",
  symbol: "JD",
  history: Array(41).fill(0.709)
};

// 18. Kuwaiti Dinar (pegged to Basket - approx 0.305)
currencyDatabase.KWD = {
  code: "KWD",
  name: "Kuwaiti Dinar",
  symbol: "KD",
  history: Array(41).fill(0.305)
};

// 19. Qatari Riyal (pegged to USD at 3.64)
currencyDatabase.QAR = {
  code: "QAR",
  name: "Qatari Riyal",
  symbol: "QR",
  history: Array(41).fill(3.64)
};

// 20. Panamanian Balboa (pegged to USD at 1:1)
currencyDatabase.PAB = {
  code: "PAB",
  name: "Panamanian Balboa",
  symbol: "B/.",
  history: Array(41).fill(1.00)
};

// 21. Bahamian Dollar (pegged to USD at 1:1)
currencyDatabase.BSD = {
  code: "BSD",
  name: "Bahamian Dollar",
  symbol: "B$",
  history: Array(41).fill(1.00)
};

// 22. Eritrean Nakfa (pegged to USD at 15.0)
currencyDatabase.ERN = {
  code: "ERN",
  name: "Eritrean Nakfa",
  symbol: "Nfk",
  history: Array(41).fill(15.00)
};

// 23. Djiboutian Franc (pegged to USD at 177.721)
currencyDatabase.DJF = {
  code: "DJF",
  name: "Djiboutian Franc",
  symbol: "Fdj",
  history: Array(41).fill(177.721)
};

// 24. Azerbaijan Manat (pegged to USD at 1.70)
currencyDatabase.AZN = {
  code: "AZN",
  name: "Azerbaijani Manat",
  symbol: "₼",
  history: Array(41).fill(1.70)
};

// 25. Turkmenistani Manat (pegged to USD at 3.50)
currencyDatabase.TMT = {
  code: "TMT",
  name: "Turkmenistani Manat",
  symbol: "T",
  history: Array(41).fill(3.50)
};

// 26. North Korean Won (pegged to USD at 900.0)
currencyDatabase.KPW = {
  code: "KPW",
  name: "North Korean Won",
  symbol: "₩",
  history: Array(41).fill(900.00)
};

// Exporting full currency database
export const currencies = currencyDatabase;

// List of all countries on the map and their currencies
export const countries = [
  { id: "032", name: "Argentina", flag: "🇦🇷", currencyCode: "ARS" },
  { id: "152", name: "Chile", flag: "🇨🇱", currencyCode: "CLP" },
  { id: "180", name: "Dem. Rep. Congo", flag: "🇨🇩", currencyCode: "CDF" },
  { id: "706", name: "Somalia", flag: "🇸🇴", currencyCode: "SOS" },
  { id: "404", name: "Kenya", flag: "🇰🇪", currencyCode: "KES" },
  { id: "729", name: "Sudan", flag: "🇸🇩", currencyCode: "SDG" },
  { id: "148", name: "Chad", flag: "🇹🇩", currencyCode: "XAF" },
  { id: "332", name: "Haiti", flag: "🇭🇹", currencyCode: "HTG" },
  { id: "214", name: "Dominican Rep.", flag: "🇩🇴", currencyCode: "DOP" },
  { id: "643", name: "Russia", flag: "🇷🇺", currencyCode: "RUB" },
  { id: "044", name: "Bahamas", flag: "🇧🇸", currencyCode: "BSD" },
  { id: "238", name: "Falkland Is.", flag: "🇫🇰", currencyCode: "FKP" },
  { id: "578", name: "Norway", flag: "🇳🇴", currencyCode: "NOK" },
  { id: "304", name: "Greenland", flag: "🇬🇱", currencyCode: "DKK" },
  { id: "260", name: "Fr. S. Antarctic Lands", flag: "🇹🇫", currencyCode: "EUR" },
  { id: "626", name: "Timor-Leste", flag: "🇹🇱", currencyCode: "USD" },
  { id: "710", name: "South Africa", flag: "🇿🇦", currencyCode: "ZAR" },
  { id: "426", name: "Lesotho", flag: "🇱🇸", currencyCode: "LSL" },
  { id: "484", name: "Mexico", flag: "🇲🇽", currencyCode: "MXN" },
  { id: "858", name: "Uruguay", flag: "🇺🇾", currencyCode: "UYU" },
  { id: "076", name: "Brazil", flag: "🇧🇷", currencyCode: "BRL" },
  { id: "068", name: "Bolivia", flag: "🇧🇴", currencyCode: "BOB" },
  { id: "604", name: "Peru", flag: "🇵🇪", currencyCode: "PEN" },
  { id: "170", name: "Colombia", flag: "🇨🇴", currencyCode: "COP" },
  { id: "591", name: "Panama", flag: "🇵🇦", currencyCode: "PAB" },
  { id: "188", name: "Costa Rica", flag: "🇨🇷", currencyCode: "CRC" },
  { id: "558", name: "Nicaragua", flag: "🇳🇮", currencyCode: "NIO" },
  { id: "340", name: "Honduras", flag: "🇭🇳", currencyCode: "HNL" },
  { id: "222", name: "El Salvador", flag: "🇸🇻", currencyCode: "USD" },
  { id: "320", name: "Guatemala", flag: "🇬🇹", currencyCode: "GTQ" },
  { id: "084", name: "Belize", flag: "🇧🇿", currencyCode: "BZD" },
  { id: "862", name: "Venezuela", flag: "🇻🇪", currencyCode: "VES" },
  { id: "328", name: "Guyana", flag: "🇬🇾", currencyCode: "GYD" },
  { id: "740", name: "Suriname", flag: "🇸🇷", currencyCode: "SRD" },
  { id: "250", name: "France", flag: "🇫🇷", currencyCode: "EUR" },
  { id: "218", name: "Ecuador", flag: "🇪🇨", currencyCode: "USD" },
  { id: "630", name: "Puerto Rico", flag: "🇵🇷", currencyCode: "USD" },
  { id: "388", name: "Jamaica", flag: "🇯🇲", currencyCode: "JMD" },
  { id: "192", name: "Cuba", flag: "🇨🇺", currencyCode: "CUP" },
  { id: "716", name: "Zimbabwe", flag: "🇿🇼", currencyCode: "ZWL" },
  { id: "072", name: "Botswana", flag: "🇧🇼", currencyCode: "BWP" },
  { id: "516", name: "Namibia", flag: "🇳🇦", currencyCode: "NAD" },
  { id: "686", name: "Senegal", flag: "🇸🇳", currencyCode: "XOF" },
  { id: "466", name: "Mali", flag: "🇲🇱", currencyCode: "XOF" },
  { id: "478", name: "Mauritania", flag: "🇲🇷", currencyCode: "MRU" },
  { id: "204", name: "Benin", flag: "🇧🇯", currencyCode: "XOF" },
  { id: "562", name: "Niger", flag: "🇳🇪", currencyCode: "XOF" },
  { id: "566", name: "Nigeria", flag: "🇳🇬", currencyCode: "NGN" },
  { id: "120", name: "Cameroon", flag: "🇨🇲", currencyCode: "XAF" },
  { id: "768", name: "Togo", flag: "🇹🇬", currencyCode: "XOF" },
  { id: "288", name: "Ghana", flag: "🇬🇭", currencyCode: "GHS" },
  { id: "384", name: "Côte d'Ivoire", flag: "🇨🇮", currencyCode: "XOF" },
  { id: "324", name: "Guinea", flag: "🇬🇳", currencyCode: "GNF" },
  { id: "624", name: "Guinea-Bissau", flag: "🇬🇼", currencyCode: "XOF" },
  { id: "430", name: "Liberia", flag: "🇱🇷", currencyCode: "LRD" },
  { id: "694", name: "Sierra Leone", flag: "🇸🇱", currencyCode: "SLL" },
  { id: "854", name: "Burkina Faso", flag: "🇧🇫", currencyCode: "XOF" },
  { id: "140", name: "Central African Rep.", flag: "🇨🇫", currencyCode: "XAF" },
  { id: "178", name: "Congo", flag: "🇨🇬", currencyCode: "XAF" },
  { id: "266", name: "Gabon", flag: "🇬🇦", currencyCode: "XAF" },
  { id: "226", name: "Eq. Guinea", flag: "🇬🇶", currencyCode: "XAF" },
  { id: "894", name: "Zambia", flag: "🇿🇲", currencyCode: "ZMW" },
  { id: "454", name: "Malawi", flag: "🇲🇼", currencyCode: "MWK" },
  { id: "508", name: "Mozambique", flag: "🇲🇿", currencyCode: "MZN" },
  { id: "748", name: "eSwatini", flag: "🇸🇿", currencyCode: "SZL" },
  { id: "024", name: "Angola", flag: "🇦🇴", currencyCode: "AOA" },
  { id: "108", name: "Burundi", flag: "🇧🇮", currencyCode: "BIF" },
  { id: "376", name: "Israel", flag: "🇮🇱", currencyCode: "ILS" },
  { id: "422", name: "Lebanon", flag: "🇱🇧", currencyCode: "LBP" },
  { id: "450", name: "Madagascar", flag: "🇲🇬", currencyCode: "MGA" },
  { id: "275", name: "Palestine", flag: "🇵🇸", currencyCode: "ILS" },
  { id: "270", name: "Gambia", flag: "🇬🇲", currencyCode: "GMD" },
  { id: "788", name: "Tunisia", flag: "🇹🇳", currencyCode: "TND" },
  { id: "012", name: "Algeria", flag: "🇩🇿", currencyCode: "DZD" },
  { id: "400", name: "Jordan", flag: "🇯🇴", currencyCode: "JOD" },
  { id: "784", name: "United Arab Emirates", flag: "🇦🇪", currencyCode: "AED" },
  { id: "634", name: "Qatar", flag: "🇶🇦", currencyCode: "QAR" },
  { id: "414", name: "Kuwait", flag: "🇰🇼", currencyCode: "KWD" },
  { id: "368", name: "Iraq", flag: "🇮🇶", currencyCode: "IQD" },
  { id: "512", name: "Oman", flag: "🇴🇲", currencyCode: "OMR" },
  { id: "548", name: "Vanuatu", flag: "🇻🇺", currencyCode: "VUV" },
  { id: "116", name: "Cambodia", flag: "🇰🇭", currencyCode: "KHR" },
  { id: "764", name: "Thailand", flag: "🇹🇭", currencyCode: "THB" },
  { id: "418", name: "Laos", flag: "🇱🇦", currencyCode: "LAK" },
  { id: "104", name: "Myanmar", flag: "🇲🇲", currencyCode: "MMK" },
  { id: "704", name: "Vietnam", flag: "🇻🇳", currencyCode: "VND" },
  { id: "408", name: "North Korea", flag: "🇰🇵", currencyCode: "KPW" },
  { id: "410", name: "South Korea", flag: "🇰🇷", currencyCode: "KRW" },
  { id: "496", name: "Mongolia", flag: "🇲🇳", currencyCode: "MNT" },
  { id: "356", name: "India", flag: "🇮🇳", currencyCode: "INR" },
  { id: "050", name: "Bangladesh", flag: "🇧🇩", currencyCode: "BDT" },
  { id: "064", name: "Bhutan", flag: "🇧🇹", currencyCode: "BTN" },
  { id: "524", name: "Nepal", flag: "🇳🇵", currencyCode: "NPR" },
  { id: "586", name: "Pakistan", flag: "🇵🇰", currencyCode: "PKR" },
  { id: "004", name: "Afghanistan", flag: "🇦🇫", currencyCode: "AFN" },
  { id: "762", name: "Tajikistan", flag: "🇹🇯", currencyCode: "TJS" },
  { id: "417", name: "Kyrgyzstan", flag: "🇰🇬", currencyCode: "KGS" },
  { id: "795", name: "Turkmenistan", flag: "🇹🇲", currencyCode: "TMT" },
  { id: "364", name: "Iran", flag: "🇮🇷", currencyCode: "IRR" },
  { id: "760", name: "Syria", flag: "🇸🇾", currencyCode: "SYP" },
  { id: "051", name: "Armenia", flag: "🇦🇲", currencyCode: "AMD" },
  { id: "752", name: "Sweden", flag: "🇸🇪", currencyCode: "SEK" },
  { id: "112", name: "Belarus", flag: "🇧🇾", currencyCode: "BYN" },
  { id: "804", name: "Ukraine", flag: "🇺🇦", currencyCode: "UAH" },
  { id: "616", name: "Poland", flag: "🇵🇱", currencyCode: "PLN" },
  { id: "040", name: "Austria", flag: "🇦🇹", currencyCode: "EUR" },
  { id: "348", name: "Hungary", flag: "🇭🇺", currencyCode: "HUF" },
  { id: "498", name: "Moldova", flag: "🇲🇩", currencyCode: "MDL" },
  { id: "642", name: "Romania", flag: "🇷🇴", currencyCode: "RON" },
  { id: "440", name: "Lithuania", flag: "🇱🇹", currencyCode: "EUR" },
  { id: "428", name: "Latvia", flag: "🇱🇻", currencyCode: "EUR" },
  { id: "233", name: "Estonia", flag: "🇪🇪", currencyCode: "EUR" },
  { id: "276", name: "Germany", flag: "🇩🇪", currencyCode: "EUR" },
  { id: "100", name: "Bulgaria", flag: "🇧🇬", currencyCode: "BGN" },
  { id: "300", name: "Greece", flag: "🇬🇷", currencyCode: "EUR" },
  { id: "792", name: "Turkey", flag: "🇹🇷", currencyCode: "TRY" },
  { id: "008", name: "Albania", flag: "🇦🇱", currencyCode: "ALL" },
  { id: "191", name: "Croatia", flag: "🇭🇷", currencyCode: "EUR" },
  { id: "756", name: "Switzerland", flag: "🇨🇭", currencyCode: "CHF" },
  { id: "442", name: "Luxembourg", flag: "🇱🇺", currencyCode: "EUR" },
  { id: "056", name: "Belgium", flag: "🇧🇪", currencyCode: "EUR" },
  { id: "528", name: "Netherlands", flag: "🇳🇱", currencyCode: "EUR" },
  { id: "620", name: "Portugal", flag: "🇵🇹", currencyCode: "EUR" },
  { id: "724", name: "Spain", flag: "🇪🇸", currencyCode: "EUR" },
  { id: "372", name: "Ireland", flag: "🇮🇪", currencyCode: "EUR" },
  { id: "540", name: "New Caledonia", flag: "🇳🇨", currencyCode: "XPF" },
  { id: "090", name: "Solomon Is.", flag: "🇸🇧", currencyCode: "SBD" },
  { id: "554", name: "New Zealand", flag: "🇳🇿", currencyCode: "NZD" },
  { id: "036", name: "Australia", flag: "🇦🇺", currencyCode: "AUD" },
  { id: "144", name: "Sri Lanka", flag: "🇱🇰", currencyCode: "LKR" },
  { id: "156", name: "China", flag: "🇨🇳", currencyCode: "CNY" },
  { id: "158", name: "Taiwan", flag: "🇹🇼", currencyCode: "TWD" },
  { id: "380", name: "Italy", flag: "🇮🇹", currencyCode: "EUR" },
  { id: "208", name: "Denmark", flag: "🇩🇰", currencyCode: "DKK" },
  { id: "826", name: "United Kingdom", flag: "🇬🇧", currencyCode: "GBP" },
  { id: "352", name: "Iceland", flag: "🇮🇸", currencyCode: "ISK" },
  { id: "031", name: "Azerbaijan", flag: "🇦🇿", currencyCode: "AZN" },
  { id: "268", name: "Georgia", flag: "🇬🇪", currencyCode: "GEL" },
  { id: "608", name: "Philippines", flag: "🇵🇭", currencyCode: "PHP" },
  { id: "458", name: "Malaysia", flag: "🇲🇾", currencyCode: "MYR" },
  { id: "096", name: "Brunei", flag: "🇧🇳", currencyCode: "BND" },
  { id: "705", name: "Slovenia", flag: "🇸🇮", currencyCode: "EUR" },
  { id: "246", name: "Finland", flag: "🇫🇮", currencyCode: "EUR" },
  { id: "703", name: "Slovakia", flag: "🇸🇰", currencyCode: "EUR" },
  { id: "203", name: "Czechia", flag: "🇨🇿", currencyCode: "CZK" },
  { id: "232", name: "Eritrea", flag: "🇪🇷", currencyCode: "ERN" },
  { id: "392", name: "Japan", flag: "🇯🇵", currencyCode: "JPY" },
  { id: "600", name: "Paraguay", flag: "🇵🇾", currencyCode: "PYG" },
  { id: "887", name: "Yemen", flag: "🇾🇪", currencyCode: "YER" },
  { id: "682", name: "Saudi Arabia", flag: "🇸🇦", currencyCode: "SAR" },
  { id: "196", name: "Cyprus", flag: "🇨🇾", currencyCode: "EUR" },
  { id: "504", name: "Morocco", flag: "🇲🇦", currencyCode: "MAD" },
  { id: "818", name: "Egypt", flag: "🇪🇬", currencyCode: "EGP" },
  { id: "434", name: "Libya", flag: "🇱🇾", currencyCode: "LYD" },
  { id: "231", name: "Ethiopia", flag: "🇪🇹", currencyCode: "ETB" },
  { id: "262", name: "Djibouti", flag: "🇩🇯", currencyCode: "DJF" },
  { id: "800", name: "Uganda", flag: "🇺🇬", currencyCode: "UGX" },
  { id: "646", name: "Rwanda", flag: "🇷🇼", currencyCode: "RWF" },
  { id: "070", name: "Bosnia and Herz.", flag: "🇧🇦", currencyCode: "BAM" },
  { id: "807", name: "Macedonia", flag: "🇲🇰", currencyCode: "MKD" },
  { id: "688", name: "Serbia", flag: "🇷🇸", currencyCode: "RSD" },
  { id: "499", name: "Montenegro", flag: "🇲🇪", currencyCode: "EUR" },
  { id: "780", name: "Trinidad and Tobago", flag: "🇹🇹", currencyCode: "TTD" },
  { id: "728", name: "S. Sudan", flag: "🇸🇸", currencyCode: "SSP" },
  { id: "124", name: "Canada", flag: "🇨🇦", currencyCode: "CAD" },
  { id: "840", name: "United States of America", flag: "🇺🇸", currencyCode: "USD" },
  { id: "398", name: "Kazakhstan", flag: "🇰🇿", currencyCode: "KZT" },
  { id: "860", name: "Uzbekistan", flag: "🇺🇿", currencyCode: "UZS" },
  { id: "598", name: "Papua New Guinea", flag: "🇵🇬", currencyCode: "PGK" },
  { id: "360", name: "Indonesia", flag: "🇮🇩", currencyCode: "IDR" },
  { id: "242", name: "Fiji", flag: "🇫🇯", currencyCode: "FJD" },
  { id: "834", name: "Tanzania", flag: "🇹🇿", currencyCode: "TZS" }
];
