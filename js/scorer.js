// scorer.js
// Responsible ONLY for scoring IPOs out of 10.
// No DOM, no API calls — pure calculation functions.

function scoreDealSize(val) {
  var m = (parseFloat(val) || 0) / 1000000;
  if (m >= 500) return 10;
  if (m >= 200) return 8;
  if (m >= 100) return 6;
  if (m >= 50)  return 4;
  return 2;
}

function scorePrice(val) {
  var p = parseFloat(val) || 0;
  if (p >= 20) return 10;
  if (p >= 15) return 8;
  if (p >= 10) return 6;
  if (p >= 5)  return 4;
  if (p > 0)   return 2;
  return 3; // unknown
}

function scoreShares(val) {
  var m = (parseFloat(val) || 0) / 1000000;
  if (m <= 0)  return 3; // unknown
  if (m <= 5)  return 10;
  if (m <= 15) return 8;
  if (m <= 30) return 6;
  if (m <= 60) return 4;
  return 2;
}

function scoreExchange(exchange) {
  if (!exchange) return 5;
  var ex = exchange.toUpperCase();
  if (ex === 'NASDAQ' || ex === 'NYSE') return 10;
  if (ex.includes('NASDAQ') || ex.includes('NYSE')) return 8;
  return 5;
}

function calculateScore(ipo) {
  var s1 = scoreDealSize(ipo.totalSharesValue);
  var s2 = scorePrice(ipo.price);
  var s3 = scoreShares(ipo.numberOfShares);
  var s4 = scoreExchange(ipo.exchange);

  var w = CONFIG.weights;
  var total = (s1 * w.dealSize) + (s2 * w.price) + (s3 * w.shares) + (s4 * w.exchange);

  return {
    total:    parseFloat(total.toFixed(1)),
    dealSize: s1,
    price:    s2,
    shares:   s3,
    exchange: s4
  };
}

function getVerdict(score, ipo) {
  var dealStr  = (parseFloat(ipo.totalSharesValue) || 0) > 0
    ? '$' + ((parseFloat(ipo.totalSharesValue)) / 1000000).toFixed(0) + 'M'
    : 'N/A';
  var priceStr = (parseFloat(ipo.price) || 0) > 0
    ? '$' + parseFloat(ipo.price).toFixed(2)
    : 'N/A';
  var exchStr  = ipo.exchange || 'exchange';

  if (score.total >= CONFIG.applyThreshold) {
    return {
      label:     'Apply',
      tagClass:  'tag-apply',
      ringClass: 'ring-high',
      barClass:  'bar-apply',
      reason:    'Strong deal (' + dealStr + ') on ' + exchStr
                 + ' at ' + priceStr + ' per share. Metrics indicate institutional backing.'
    };
  }

  if (score.total >= CONFIG.cautionThreshold) {
    return {
      label:     'Apply with Caution',
      tagClass:  'tag-caution',
      ringClass: 'ring-medium',
      barClass:  'bar-caution',
      reason:    'Average signals. Deal size ' + dealStr
                 + '. Review company fundamentals before applying.'
    };
  }

  return {
    label:     'Skip',
    tagClass:  'tag-skip',
    ringClass: 'ring-low',
    barClass:  'bar-skip',
    reason:    'Weak indicators. Small deal (' + dealStr
               + ') with low price signals. Higher listing risk.'
  };
}

function scoreAll(ipos) {
  return ipos.map(function(ipo) {
    var score   = calculateScore(ipo);
    var verdict = getVerdict(score, ipo);
    return { raw: ipo, score: score, verdict: verdict };
  });
}
