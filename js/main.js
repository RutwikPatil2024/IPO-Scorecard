// main.js
// Entry point for the IPO Scorecard app.
// Coordinates between ipoFetcher, scorer, and renderer.
// No business logic or DOM building here — just orchestration.

var cachedScored = []; // store scored IPOs for filter/sort re-render

// ---- Main load function ----
async function loadScorecard() {
  var btn = document.getElementById('refresh-btn');
  btn.disabled    = true;
  btn.textContent = 'Loading...';

  showStatus('Fetching live IPO data from Finnhub...');
  document.getElementById('summary-row').style.display = 'none';
  document.getElementById('card-grid').innerHTML = '';

  try {
    // Step 1: Fetch live data
    var ipos = await fetchIpos();

    if (ipos.length === 0) {
      showStatus('No upcoming IPOs found in the next ' + CONFIG.dayRange + ' days. Try again later.');
      btn.disabled    = false;
      btn.textContent = 'Refresh Data';
      return;
    }

    // Step 2: Score all IPOs
    cachedScored = scoreAll(ipos);

    // Step 3: Render
    hideStatus();
    applyFiltersAndRender();

  } catch (err) {
    console.error('Scorecard load failed:', err);
    showStatus(
      'Could not load data. Make sure you are running via Live Server (not file://). Error: ' + err.message,
      true
    );
  }

  btn.disabled    = false;
  btn.textContent = 'Refresh Data';
}

// ---- Apply filters + sort, then render ----
function applyFiltersAndRender() {
  var exchangeVal = document.getElementById('exchange-filter').value;
  var sortVal     = document.getElementById('sort-filter').value;

  // Filter
  var filtered = cachedScored.filter(function(item) {
    if (exchangeVal === 'all') return true;
    return (item.raw.exchange || '').toUpperCase() === exchangeVal.toUpperCase();
  });

  // Sort
  filtered.sort(function(a, b) {
    if (sortVal === 'score') return b.score.total - a.score.total;
    if (sortVal === 'size')  return (b.raw.totalSharesValue || 0) - (a.raw.totalSharesValue || 0);
    if (sortVal === 'date')  return new Date(a.raw.date) - new Date(b.raw.date);
    return 0;
  });

  renderSummary(filtered);
  renderCards(filtered);
}

// ---- Filter change listeners ----
document.getElementById('exchange-filter').addEventListener('change', function() {
  if (cachedScored.length > 0) applyFiltersAndRender();
});

document.getElementById('sort-filter').addEventListener('change', function() {
  if (cachedScored.length > 0) applyFiltersAndRender();
});

// ---- Start on page load ----
loadScorecard();
