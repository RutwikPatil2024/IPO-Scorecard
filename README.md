# Bluestock – IPO Scorecard

A lightweight, no-install web tool that scores upcoming IPOs out of 10 and gives a clear verdict — Apply, Apply with Caution, or Skip — built with plain HTML, CSS, and JavaScript.

## Overview

This is a single-page dashboard that fetches live upcoming IPO data from the Finnhub API and scores each IPO based on deal size, IPO price, float size, and exchange listing. The goal is to help users quickly identify which IPOs are worth applying for before the market decides.

## Features

- **Live IPO data** — Fetches upcoming IPOs for the next 60 days from the Finnhub API
- **Automated scoring** — Each IPO is scored out of 10 using a weighted formula across four financial signals
- **Verdict labels** — Each IPO gets one of three verdicts: **Apply**, **Apply with Caution**, or **Skip**
- **Score breakdown** — Visual progress bars showing individual scores for Deal Size, IPO Price, Float Size, and Exchange
- **Summary row** — At-a-glance count of total IPOs and how many fall in each verdict category
- **Exchange filter** — Filter IPOs by NASDAQ or NYSE
- **Sort options** — Sort by Highest Score, IPO Date, or Deal Size
- **Manual refresh** — Refresh button to re-fetch the latest live data

## Scoring Criteria

| Signal | Weight | What it measures |
|--------|--------|-----------------|
| Deal Size | 40% | Total value of shares offered ($M) |
| IPO Price | 30% | Offer price per share |
| Float Size | 20% | Number of shares offered (lower float = higher score) |
| Exchange | 10% | Listing exchange (NASDAQ/NYSE score highest) |

## Verdict Thresholds

| Verdict | Score Range |
|---------|------------|
| Apply | 7.5 and above |
| Apply with Caution | 5.0 – 7.4 |
| Skip | Below 5.0 |

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- [Finnhub API](https://finnhub.io) — for live IPO calendar data

## Setup

No installation required.

1. Download or clone the repository.
2. Open `index.html` via a local server (e.g. VS Code Live Server).
3. The scorecard loads and scores live IPO data automatically.

> **Note:** The Finnhub API must be accessed over HTTP/HTTPS, not the `file://` protocol. Use a local development server such as VS Code Live Server or `npx serve`.

## Project Structure

```
ipo-scorecard/
├── index.html            # Main HTML page
├── css/
│   ├── header.css        # Header and nav styles
│   ├── layout.css        # Page layout and toolbar styles
│   └── card.css          # IPO card and score styles
└── js/
    ├── config.js         # API keys, score weights, and thresholds
    ├── ipoFetcher.js     # Finnhub API calls and data parsing
    ├── scorer.js         # Scoring and verdict logic
    ├── renderer.js       # DOM rendering functions
    └── main.js           # Orchestration, filters, and sort
```