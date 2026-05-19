// renderer.js
// Responsible ONLY for building DOM elements and updating the page.
// No API calls, no scoring logic — pure rendering functions.

// ---- Format helpers (always parse to number first) ----

function fmtDeal(val) {
  var n = parseFloat(val) || 0;
  if (n <= 0) return 'N/A';
  var m = n / 1000000;
  if (m >= 1000) return '$' + (m / 1000).toFixed(1) + 'B';
  return '$' + m.toFixed(0) + 'M';
}

function fmtShares(n) {
  var v = parseFloat(n) || 0;
  if (v <= 0) return 'N/A';
  return (v / 1000000).toFixed(1) + 'M';
}

function fmtPrice(p) {
  var v = parseFloat(p) || 0;
  if (v <= 0) return 'N/A';
  return '$' + v.toFixed(2);
}

// ---- Build one IPO card element ----

function buildCard(item) {
  var ipo     = item.raw;
  var score   = item.score;
  var verdict = item.verdict;

  var card = document.createElement('div');
  card.className = 'ipo-card';

  card.innerHTML =
    '<div class="card-bar ' + verdict.barClass + '"></div>' +

    '<div class="card-head">' +
      '<div class="card-head-row">' +
        '<div class="company-name">' + ipo.name + '</div>' +
        '<div class="exch-date">' +
          (ipo.exchange ? ipo.exchange + '<br>' : '') +
          (ipo.date || '') +
        '</div>' +
      '</div>' +
      (ipo.symbol ? '<div class="sym-tag">' + ipo.symbol + '</div>' : '') +
      '<div class="card-data" style="margin-top:10px">' +
        '<div class="data-item">Price: <strong>' + fmtPrice(ipo.price) + '</strong></div>' +
        '<div class="data-item">Deal: <strong>' + fmtDeal(ipo.totalSharesValue) + '</strong></div>' +
        '<div class="data-item">Shares: <strong>' + fmtShares(ipo.numberOfShares) + '</strong></div>' +
        '<div class="data-item">Status: <strong>' + (ipo.status || '-') + '</strong></div>' +
      '</div>' +
    '</div>' +

    '<div class="card-verdict">' +
      '<div class="score-ring ' + verdict.ringClass + '">' +
        '<span class="score-main">' + score.total + '</span>' +
        '<span class="score-out">/10</span>' +
      '</div>' +
      '<div class="verdict-wrap">' +
        '<span class="verdict-tag ' + verdict.tagClass + '">' + verdict.label + '</span>' +
        '<div class="verdict-reason">' + verdict.reason + '</div>' +
      '</div>' +
    '</div>' +

    '<div class="card-breakdown">' +
      '<div class="breakdown-heading">Score Breakdown</div>' +
      buildBar('Deal Size',  score.dealSize) +
      buildBar('IPO Price',  score.price) +
      buildBar('Float Size', score.shares) +
      buildBar('Exchange',   score.exchange) +
    '</div>';

  return card;
}

function buildBar(name, val) {
  var pct = (val / 10 * 100) + '%';
  return '<div class="bar-row">' +
    '<span class="bar-name">' + name + '</span>' +
    '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '"></div></div>' +
    '<span class="bar-score">' + val + '</span>' +
  '</div>';
}

function renderSummary(items) {
  var apply   = items.filter(function(i) { return i.score.total >= CONFIG.applyThreshold; }).length;
  var caution = items.filter(function(i) {
    return i.score.total >= CONFIG.cautionThreshold && i.score.total < CONFIG.applyThreshold;
  }).length;
  var skip = items.filter(function(i) { return i.score.total < CONFIG.cautionThreshold; }).length;

  document.getElementById('sum-total').textContent   = items.length;
  document.getElementById('sum-apply').textContent   = apply;
  document.getElementById('sum-caution').textContent = caution;
  document.getElementById('sum-skip').textContent    = skip;
  document.getElementById('summary-row').style.display = 'flex';
}

function renderCards(items) {
  var grid = document.getElementById('card-grid');
  grid.innerHTML = '';

  if (items.length === 0) {
    grid.innerHTML = '<p style="color:#888;padding:20px;grid-column:1/-1">No IPOs match the selected filter.</p>';
    return;
  }

  items.forEach(function(item) {
    grid.appendChild(buildCard(item));
  });
}

function showStatus(msg, isError) {
  var wrap = document.getElementById('status-wrap');
  var text = document.getElementById('status-text');
  wrap.style.display = 'block';
  text.textContent   = msg;
  text.className     = isError ? 'status-text status-error' : 'status-text';
}

function hideStatus() {
  document.getElementById('status-wrap').style.display = 'none';
}
