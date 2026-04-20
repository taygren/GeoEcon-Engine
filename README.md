# 🌐 Big Cycle Decision Engine

> A dynamic geoeconomic arbitrage and investment analysis framework synthesizing Ray Dalio's *Big Debt Cycle*, *Changing World Order*, *How Countries Go Broke*, and the Geoeconomic Instruments Triangular Framework into an interactive decisioning engine.

---

## Overview

The **Big Cycle Decision Engine** is a structured analytical tool for investors, strategists, and policy analysts seeking to:

- Diagnose a country's position within the Long-Term Debt Cycle and Empire Cycle
- Score geoeconomic instrument risk across five core attributes (Precision, Impact, Circumvention, Visibility, Speed)
- Generate scenario-specific investment arbitrage decisions (Deflationary Depression, Inflationary Depression, Late Stage MP3)
- Monitor the Five Driving Forces in real-time using a configurable signal dashboard
- Map rising vs. declining power dynamics and their portfolio implications

---

## Framework Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    BIG CYCLE DECISION ENGINE                 │
├─────────────┬────────────────┬──────────────┬───────────────┤
│  LAYER 1    │    LAYER 2     │   LAYER 3    │   LAYER 4     │
│  Input      │  Processing    │  Scenario    │  Decision     │
│  Nodes      │  Logic         │  Generator   │  Matrix       │
│             │                │              │               │
│ • Debt/     │ • Debt Sust.   │ • Deflation- │ • Cycle Stage │
│   Money     │   Equation     │   ary Dep.   │   Allocation  │
│ • Internal  │ • MP Switch    │ • Inflation- │ • Arbitrage   │
│   Order     │   (1/2/3)      │   ary Dep.   │   Signals     │
│ • External  │ • Bubble       │ • Late Cycle │ • Jurisdiction│
│   Order     │   Detection    │   (Stage 5)  │   Weighting   │
│ • Nature    │   Algorithm    │ • War Economy│               │
│ • Technology│                │              │               │
├─────────────┴────────────────┴──────────────┴───────────────┤
│              LAYER 5: FEEDBACK LOOP MONITORING               │
│         Wealth Confiscation Loop | War Economy Loop          │
├─────────────────────────────────────────────────────────────┤
│            GEOECONOMIC INSTRUMENT OVERLAY                    │
│  Instrument Attributes × Strategic Utility × Capacities     │
└─────────────────────────────────────────────────────────────┘
```

---

## Features

### 🔬 Five Forces Diagnostic Panel
Score each of the five driving forces on a 0–10 scale with guided indicator inputs:
- Debt/Money/Economic Cycle
- Internal Order Cycle
- External Order Cycle
- Acts of Nature / Climate Resilience
- Technology/Innovation Adoption

### 📊 Debt Sustainability Calculator
Input nominal interest rate, nominal growth rate, and debt/income ratio to compute:
- i vs. g differential and sustainability status
- Monetary Policy stage classification (MP1 / MP2 / MP3)
- "Beautiful Deleveraging" vs. "Ponzi Finance" signal

### 🧠 Bubble Detection Algorithm
7-point checklist scoring system. Triggers "BUBBLE ALERT" at ≥5/7 confirmed conditions.

### 🌍 Geopolitical Positioning Map
Score any country across:
- Financial health (debt, reserves, current account)
- Internal order (wealth gap, polarization)
- External power (trade share, military, reserve currency)
- Nature resilience
- Tech leadership

Outputs: **Rising / Neutral / Declining** classification with investment posture.

### ⚔️ Geoeconomic Instrument Analyzer
Based on the Triangular Framework (Farrell & Newman):
- Score instrument **Precision, Impact, Circumvention Potential, Visibility, Speed/Flexibility**
- Map to **Strategic Utility** (Pressure/Coercion, Disruption, Attrition, De-Risking, Autonomy, Dominance)
- Assess sender/target **Geoeconomic Capacities** (Size Asymmetries, Strategic Dependencies, Market Gravity, Institutional Effectiveness)

### 📈 Scenario & Arbitrage Matrix
Generates a tailored investment decision matrix based on:
- Cycle Stage (Early / Bubble / Top / Depression / MP3 Deleveraging / Normalization)
- Scenario Type (Deflationary vs. Inflationary)
- Jurisdiction risk
- Historical analogy matching

### 📉 Technical Signal Integration
Layered technical analysis overlay for timing entries/exits:
- RSI overbought/oversold zones
- MACD crossover signals
- Bollinger Band squeeze detection
- Support/Resistance level inputs

---

## File Structure

```
big-cycle-engine/
├── README.md                    # This file
├── index.html                   # Main application (single-file, zero dependencies)
├── data/
│   ├── historical-analogies.json    # 1930s, Weimar, Japan, UK post-WWII reference data
│   ├── country-profiles.json        # Seed data for major economies
│   └── instrument-scenarios.json    # Geoeconomic instrument case studies
├── docs/
│   ├── framework-overview.md        # Full framework documentation
│   ├── dalio-synthesis.md           # Synthesized Dalio principles reference
│   └── geoeconomic-instruments.md   # Triangular framework documentation
└── src/
    ├── engine.js                # Core decisioning logic (standalone module)
    ├── scoring.js               # Scoring algorithms for all five layers
    └── scenarios.js             # Scenario generation and arbitrage mapping
```

---

## Theoretical Foundations

| Source | Key Contribution |
|---|---|
| Dalio — *Principles for Navigating Big Debt Crises* | MP1/MP2/MP3 mechanics, deflationary vs. inflationary depression templates |
| Dalio — *Principles for Dealing with the Changing World Order* | Five Forces, Empire Cycle Stages 1–6, Rising/Declining Power indicators |
| Dalio — *How Countries Go Broke* | Debt sustainability equation, currency debasement sequence, Japan/Weimar/US 1930s analogies |
| Farrell & Newman — *Underground Empire / Geoeconomics* | Triangular Framework: Instrument Attributes × Capacities × Strategic Utility |
| Babson Technical Analysis Guide | RSI, MACD, Bollinger Band overlays for entry/exit timing |

---

## Usage

Open `index.html` in any modern browser — no build step, no dependencies, no server required.

For API-powered mode (Claude intelligence panel), add your Anthropic API key in the settings panel within the app.

---

## Disclaimer

This tool is for analytical and educational purposes. It is not investment advice. All frameworks are synthesized from published academic and practitioner sources. Past historical analogies do not guarantee future outcomes.
