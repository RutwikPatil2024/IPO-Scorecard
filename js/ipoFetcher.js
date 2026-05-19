// ipoFetcher.js
// Responsible ONLY for fetching IPO data from Finnhub API.
// Returns a clean array of IPO objects with all fields parsed as correct types.
// Finnhub IPO Calendar docs: https://finnhub.io/docs/api/ipo-calendar

// Build date string YYYY-MM-DD from a Date object
function formatDate(date) {
  var y = date.getFullYear();
  var m = String(date.getMonth() + 1).padStart(2, '0');
  var d = String(date.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + d;
}

// Calculate from/to date range based on CONFIG.dayRange
function getDateRange() {
  var from = new Date();
  var to   = new Date();
  to.setDate(to.getDate() + CONFIG.dayRange);
  return { from: formatDate(from), to: formatDate(to) };
}

// Fetch live IPO calendar from Finnhub
async function fetchIpos() {
  var range = getDateRange();

  var url = 'https://finnhub.io/api/v1/calendar/ipo'
    + '?from='  + range.from
    + '&to='    + range.to
    + '&token=' + CONFIG.finnhubKey;

  var response = await fetch(url);

  if (!response.ok) {
    throw new Error('Finnhub returned HTTP ' + response.status);
  }

  var data = await response.json();
  var raw  = data.ipoCalendar || [];

  console.log('Finnhub raw response:', raw.length, 'IPOs');

  // Parse ALL fields - Finnhub returns numbers as strings in some cases
  var valid = raw
    .filter(function(ipo) { return ipo.name && ipo.date; })
    .map(function(ipo) {
      return {
        name:             String(ipo.name   || ''),
        symbol:           String(ipo.symbol || ''),
        date:             String(ipo.date   || ''),
        exchange:         String(ipo.exchange || ''),
        status:           String(ipo.status  || ''),
        price:            parseFloat(ipo.price)            || 0,
        numberOfShares:   parseFloat(ipo.numberOfShares)   || 0,
        totalSharesValue: parseFloat(ipo.totalSharesValue) || 0
      };
    });

  console.log('Valid IPOs after parsing:', valid.length);
  return valid;
}
