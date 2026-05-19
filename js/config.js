// config.js
// Central configuration for the IPO Scorecard app.
// Change API keys or settings here without touching other files.

var CONFIG = {
  // Finnhub API key (free plan - 60 calls/minute)
  finnhubKey: 'd84ln51r01qutij9akb0d84ln51r01qutij9akbg',

  // How many days ahead to look for upcoming IPOs
  dayRange: 60,

  // Score thresholds
  applyThreshold:  7.5,   // score >= this = Apply
  cautionThreshold: 5.0,  // score >= this = Caution, else Skip

  // Score weights (must add up to 1.0)
  weights: {
    dealSize: 0.40,
    price:    0.30,
    shares:   0.20,
    exchange: 0.10
  }
};
