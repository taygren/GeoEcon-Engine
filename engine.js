/**
 * Big Cycle Decision Engine — Core Logic
 * Synthesizes Dalio's Big Cycle + Geoeconomic Instruments Framework
 * into a mechanical probability-based decisioning system.
 */

"use strict";

// ============================================================
// LAYER 1: FIVE FORCES SCORING
// ============================================================

/**
 * Computes aggregate "Empire Health Score" from Five Forces inputs.
 * Each force scored 0–10 where 10 = most stressed / declining.
 * Returns: { total, classification, empireStage, riskLevel }
 */
function computeFiveForces(forces) {
  const { debt, internalOrder, externalOrder, nature, technology } = forces;
  
  // Weighted scoring — debt and internal order are leading indicators
  const weights = {
    debt: 0.30,
    internalOrder: 0.25,
    externalOrder: 0.20,
    nature: 0.10,
    technology: 0.15
  };

  const weightedScore =
    debt * weights.debt +
    internalOrder * weights.internalOrder +
    externalOrder * weights.externalOrder +
    nature * weights.nature +
    technology * weights.technology;

  const empireStage = classifyEmpireStage(weightedScore, forces);
  const classification = classifyPower(weightedScore);

  return {
    total: weightedScore,
    raw: forces,
    weights,
    empireStage,
    classification,
    riskLevel: weightedScore > 7 ? "CRITICAL" : weightedScore > 5 ? "ELEVATED" : weightedScore > 3 ? "MODERATE" : "LOW"
  };
}

function classifyEmpireStage(score, forces) {
  // Stage classification logic per Dalio's framework
  if (forces.debt > 8 && forces.internalOrder > 7) return { stage: 5, label: "Decline / Crisis Precursor", color: "#ff4444" };
  if (forces.debt > 7 && forces.externalOrder > 6) return { stage: 5, label: "Late Cycle — Stage 5", color: "#ff6600" };
  if (score > 7) return { stage: 5, label: "Stage 5 — Decline", color: "#ff4444" };
  if (score > 5.5) return { stage: 4, label: "Stage 4 — Overextension", color: "#ffaa00" };
  if (score > 4) return { stage: 3, label: "Stage 3 — Peak Power", color: "#ffdd00" };
  if (score > 2.5) return { stage: 2, label: "Stage 2 — Building Power", color: "#88dd00" };
  return { stage: 1, label: "Stage 1 — New Order / Rising", color: "#00cc66" };
}

function classifyPower(score) {
  if (score > 6.5) return { type: "declining", label: "Declining Empire", posture: "preservation" };
  if (score > 4) return { type: "stable", label: "Stable/Mature Power", posture: "balanced" };
  if (score > 2) return { type: "rising", label: "Rising Power", posture: "growth" };
  return { type: "emerging", label: "Emerging/Neutral Power", posture: "aggressive_long" };
}


// ============================================================
// LAYER 2A: DEBT SUSTAINABILITY ENGINE
// ============================================================

/**
 * Computes debt sustainability and predicts inevitable policy response.
 * @param {number} i - Nominal interest rate (%)
 * @param {number} g - Nominal GDP growth rate (%)
 * @param {number} debtToIncome - Debt/Income ratio (e.g., 1.3 for 130%)
 * @param {number} primaryBalance - Primary surplus/deficit as % of GDP (negative = deficit)
 * @returns Sustainability analysis object
 */
function computeDebtSustainability(i, g, debtToIncome, primaryBalance) {
  const iMinusG = i - g;
  const debtAcceleration = debtToIncome * (iMinusG / 100);
  const sustainabilityGap = primaryBalance / 100 - debtAcceleration;
  
  let status, mpStage, signal;

  // Classify MP stage based on conditions
  if (i <= 0.25) {
    mpStage = "MP3";
    signal = "FISCAL_MONETIZATION";
  } else if (i <= 2.0 && debtToIncome > 2.0) {
    mpStage = "MP2";
    signal = "QE_REQUIRED";
  } else {
    mpStage = "MP1";
    signal = "CONVENTIONAL";
  }

  if (iMinusG > 2 && debtToIncome > 1.5) {
    status = "PONZI_FINANCE";
  } else if (iMinusG > 0 && debtToIncome > 1.0) {
    status = "UNSUSTAINABLE";
  } else if (iMinusG < 0) {
    status = "BEAUTIFUL_DELEVERAGING";
  } else {
    status = "BORDERLINE";
  }

  const inevitablePolicy = predictPolicyResponse(status, mpStage, debtToIncome);

  return {
    iMinusG,
    debtAcceleration,
    sustainabilityGap,
    status,
    mpStage,
    signal,
    inevitablePolicy,
    debtTrajectory: iMinusG > 0 ? "COMPOUNDING" : "DECLINING",
    printingProbability: computePrintingProbability(status, debtToIncome, mpStage)
  };
}

function predictPolicyResponse(status, mpStage, debtToIncome) {
  if (status === "PONZI_FINANCE" || status === "UNSUSTAINABLE") {
    if (mpStage === "MP3") {
      return {
        response: "HELICOPTER_MONEY",
        description: "Coordinated fiscal-monetary stimulus. Governments print to fund deficits directly.",
        arbitrage: { short: ["Cash", "Nominal Bonds"], long: ["Gold", "Inflation-Linked Bonds", "Real Assets", "Commodities"] }
      };
    }
    if (mpStage === "MP2") {
      return {
        response: "QUANTITATIVE_EASING",
        description: "Central bank asset purchases to suppress yields. Capital seeks real assets.",
        arbitrage: { short: ["Short-duration cash"], long: ["Equities", "Gold", "Credit (initially)"] }
      };
    }
    return {
      response: "RATE_CUTS_IMMINENT",
      description: "MP1 exhaustion approaching. Rates will be cut to manage debt service.",
      arbitrage: { short: ["Variable rate debt exposure"], long: ["Long-duration Treasuries (initially)", "Rate-sensitive equities"] }
    };
  }
  if (status === "BEAUTIFUL_DELEVERAGING") {
    return {
      response: "NORMALIZATION",
      description: "Growth exceeds interest rates. Debt burden naturally declining. Standard monetary policy.",
      arbitrage: { short: [], long: ["Equities", "Corporate Credit", "Risk Assets broadly"] }
    };
  }
  return {
    response: "WATCH_AND_WAIT",
    description: "Borderline sustainability. Monitor debt acceleration closely.",
    arbitrage: { short: [], long: ["Quality equities", "Balanced positioning"] }
  };
}

function computePrintingProbability(status, debtToIncome, mpStage) {
  let base = 0;
  if (status === "PONZI_FINANCE") base = 0.90;
  else if (status === "UNSUSTAINABLE") base = 0.70;
  else if (status === "BORDERLINE") base = 0.35;
  else base = 0.10;

  if (debtToIncome > 3.0) base = Math.min(base + 0.10, 0.99);
  if (mpStage === "MP3") base = Math.min(base + 0.05, 0.99);

  return Math.round(base * 100);
}


// ============================================================
// LAYER 2B: BUBBLE DETECTION ALGORITHM
// ============================================================

/**
 * 7-point bubble detection. Alert fires at ≥5/7.
 * Each condition: true (1) or false (0)
 */
function detectBubble(conditions) {
  const {
    pricesHighRelativeToHistory,   // Prices high vs. traditional valuation measures
    unsustainablePriceDiscounting, // Prices discounting unsustainable future appreciation
    broadBullishSentiment,         // Widespread bullish sentiment
    leveragedPurchases,            // Purchases financed by high leverage
    forwardPurchases,              // Extended forward purchases / inventory building
    newBuyersEntering,             // New, inexperienced buyers entering market
    stimulativeMonetaryPolicy      // Loose monetary policy inflating bubble further
  } = conditions;

  const conditionArray = [
    pricesHighRelativeToHistory,
    unsustainablePriceDiscounting,
    broadBullishSentiment,
    leveragedPurchases,
    forwardPurchases,
    newBuyersEntering,
    stimulativeMonetaryPolicy
  ];

  const score = conditionArray.filter(Boolean).length;
  const isBubble = score >= 5;

  return {
    score,
    maxScore: 7,
    isBubble,
    severity: score >= 6 ? "EXTREME" : score >= 5 ? "HIGH" : score >= 3 ? "MODERATE" : "LOW",
    recommendation: isBubble
      ? "REDUCE LEVERAGE. Rotate from cyclicals/bubble assets to quality. Set stops."
      : score >= 3
        ? "ELEVATED RISK. Monitor conditions. Avoid concentrated positions."
        : "Conditions appear non-bubble. Standard risk management applies.",
    conditions: {
      pricesHighRelativeToHistory,
      unsustainablePriceDiscounting,
      broadBullishSentiment,
      leveragedPurchases,
      forwardPurchases,
      newBuyersEntering,
      stimulativeMonetaryPolicy
    }
  };
}


// ============================================================
// LAYER 3: SCENARIO GENERATOR
// ============================================================

/**
 * Generates investment scenario based on currency regime and debt denomination.
 * Critical "fork in the road" that determines crisis type.
 */
function generateScenario(params) {
  const {
    debtInOwnCurrency,     // Boolean: is debt denominated in own currency?
    ratesAtZero,           // Boolean: have rates hit zero?
    capitalFlightRisk,     // 0–10 scale
    internalConflictLevel, // 0–10 scale
    currencyCollapseRisk,  // 0–10 scale
    externalConflictLevel  // 0–10 scale
  } = params;

  // FORK: Deflationary vs. Inflationary
  if (debtInOwnCurrency && !capitalFlightRisk > 6) {
    return generateDeflationaryScenario(ratesAtZero, internalConflictLevel);
  } else {
    return generateInflationaryScenario(capitalFlightRisk, currencyCollapseRisk);
  }
}

function generateDeflationaryScenario(ratesAtZero, internalConflict) {
  const phase = ratesAtZero ? "POST_ZERO_BOUND" : "APPROACHING_ZERO_BOUND";
  return {
    type: "DEFLATIONARY_DEPRESSION",
    label: "Deflationary Depression — 'US 1930s/2008 Path'",
    mechanism: "Asset prices fall → Debtors sell assets → Wealth effect negative → Spending collapses",
    phase,
    policyResponse: "Printing money to offset credit contraction (Reflation)",
    analogy: "US 1929–1933, US 2008–2020, Japan 1990–present",
    arbitrage: {
      prePrinting: {
        long: ["Government Bonds (flight to safety)", "Gold (crisis hedge)"],
        short: ["Risk assets", "Cyclical equities", "Credit"]
      },
      postPrinting: {
        long: ["Gold", "Equities (reflation trade)", "Real Assets", "Commodities"],
        short: ["Cash", "Nominal Bonds (real return destruction)"]
      }
    },
    warningSignals: [
      "Yield curve inversion",
      "Credit spreads widening",
      "Asset price deflation beginning",
      "Bankruptcy rate rising"
    ]
  };
}

function generateInflationaryScenario(capitalFlightRisk, currencyCollapseRisk) {
  const severity = (capitalFlightRisk + currencyCollapseRisk) / 2;
  const isHyperinflation = severity > 7;
  return {
    type: "INFLATIONARY_DEPRESSION",
    label: isHyperinflation ? "Hyperinflationary Collapse — 'Weimar Path'" : "Inflationary Depression — 'EM Path'",
    mechanism: "Capital outflows → Currency plummets → Import prices rise → Inflation spikes → More capital flight",
    severity: severity > 7 ? "HYPERINFLATION_RISK" : "HIGH_INFLATION_RISK",
    analogy: isHyperinflation ? "Weimar Germany 1919–1923" : "Argentina, Turkey, EM crisis countries",
    arbitrage: {
      defensive: {
        short: ["Local Currency", "Local Government Bonds", "Local nominal assets"],
        long: ["Gold", "Commodities", "USD/Reserve Currency assets", "Foreign equities", "Real estate (careful)"]
      },
      tactical: {
        long: ["Energy producers", "Agricultural commodities", "Hard assets"],
        avoid: ["Fixed-income in devaluing currency", "Consumer discretionary in target economy"]
      }
    },
    warningSignals: [
      "Current account deficit widening",
      "Foreign reserves declining rapidly",
      "Currency depreciation accelerating",
      "Inflation persistently above 8–10%"
    ]
  };
}


// ============================================================
// LAYER 4: DECISION MATRIX
// ============================================================

/**
 * Returns actionable allocation shifts based on cycle stage + scenario.
 */
function generateDecisionMatrix(cycleStage, scenarioType, jurisdictionRisk) {
  const matrix = {
    EARLY_CYCLE: {
      label: "Early Cycle",
      keySignals: "Low debt, high growth (g > i), MP1 easing",
      action: "LEVERAGE LONG",
      allocations: {
        equities: "HIGH — broad cyclical exposure",
        bonds: "LOW — yields rising",
        gold: "LOW — risk-on environment",
        cash: "MINIMAL",
        real_assets: "MODERATE",
        alternatives: "SELECTIVE"
      },
      spiderMove: "Leverage long: Equities, Real Estate, Corporate Credit"
    },
    BUBBLE: {
      label: "Bubble Formation",
      keySignals: "Debt >300% GDP, new buyers entering, MP1 tightening begins",
      action: "REDUCE LEVERAGE",
      allocations: {
        equities: "REDUCE — rotate cyclicals to quality",
        bonds: "SHORT-DURATION — watch tightening gauge",
        gold: "MODERATE — hedge building",
        cash: "INCREASING",
        real_assets: "HOLD",
        alternatives: "INCREASE — hedges, options"
      },
      spiderMove: "Reduce leverage: Rotate from Cyclicals to Quality. Watch tightening gauge."
    },
    TOP: {
      label: "Cycle Top",
      keySignals: "Curve inverts, short rates peak, capacity constraints",
      action: "DEFENSIVE POSTURE",
      allocations: {
        equities: "MINIMAL — exit bubble assets",
        bonds: "SHORT-TERM GOV ONLY",
        gold: "HIGH — safe haven",
        cash: "HIGH",
        real_assets: "HOLD",
        alternatives: "SHORT bubble assets"
      },
      spiderMove: "Defensive: Cash + Short-term Gov Bonds. Short: Risky/Bubble Assets."
    },
    DEPRESSION_EARLY: {
      label: "Depression (Early Phase)",
      keySignals: "Asset prices crash, liquidity dries up, policy lag",
      action: "PRESERVE CAPITAL",
      allocations: {
        equities: "AVOID",
        bonds: scenarioType === "DEFLATIONARY" ? "GOV BONDS — safe haven" : "AVOID — local currency risk",
        gold: scenarioType === "INFLATIONARY" ? "MAXIMUM" : "HIGH",
        cash: scenarioType === "INFLATIONARY" ? "FOREIGN CURRENCY ONLY" : "HIGH",
        real_assets: "HARD ASSETS — physical gold, commodities",
        alternatives: "AVOID ALL CREDIT"
      },
      spiderMove: scenarioType === "INFLATIONARY"
        ? "Short local currency/bonds. Long: Gold, Foreign FX, Commodities."
        : "Preserve: Gov Bonds + Gold. Avoid: All Credit/Equities."
    },
    MP3_DELEVERAGING: {
      label: "MP3 / Fiscal Monetization",
      keySignals: "Rates at 0%, fiscal deficits monetized, printing on",
      action: "SHORT CASH / LONG REAL ASSETS",
      allocations: {
        equities: "SELECTIVE — innovation sectors, real asset cos",
        bonds: "AVOID NOMINAL — inflation-linked only",
        gold: "MAXIMUM",
        cash: "MINIMIZE — losing purchasing power",
        real_assets: "MAXIMUM — commodities, real estate, energy",
        alternatives: "Crypto/BTC (alternative money thesis), inflation hedges"
      },
      spiderMove: "ULTIMATE ARBITRAGE: Short Cash/Nominal Bonds. Long: Gold, Inflation-Linked, Real Assets, Innovation."
    },
    NORMALIZATION: {
      label: "Normalization / Recovery",
      keySignals: "Debt/Income ratios stabilize, productivity rises",
      action: "RE-ENTER RISK",
      allocations: {
        equities: "INCREASING — slowly re-enter",
        bonds: "MODERATE — yields normalizing",
        gold: "REDUCE",
        cash: "REDUCE",
        real_assets: "HOLD",
        alternatives: "INNOVATION sectors"
      },
      spiderMove: "Re-enter Equities (slowly). Focus: Innovation sectors, productivity plays."
    }
  };

  const decision = matrix[cycleStage] || matrix.MP3_DELEVERAGING;

  // Jurisdiction risk overlay
  const jurisdictionOverlay = jurisdictionRisk > 7
    ? {
        alert: "HIGH JURISDICTION RISK",
        action: "DIVERSIFY JURISDICTION IMMEDIATELY",
        notes: "Risk of capital controls, wealth taxes, asset seizures. Move capital to neutral jurisdictions (Singapore, Switzerland, UAE)."
      }
    : jurisdictionRisk > 5
      ? {
          alert: "ELEVATED JURISDICTION RISK",
          action: "REDUCE CONCENTRATION IN HOME JURISDICTION",
          notes: "Begin building foreign asset base. Consider offshore legal structures."
        }
      : null;

  return { ...decision, jurisdictionOverlay };
}


// ============================================================
// LAYER 5: GEOECONOMIC INSTRUMENT SCORING
// ============================================================

/**
 * Scores a geoeconomic instrument across five attributes.
 * Outputs severity matrix and strategic utility classification.
 */
function scoreGeoeconomicInstrument(attributes) {
  const { precision, impact, circumvention, visibility, speed } = attributes;
  // 1=low, 5=high for each attribute

  const severityScore = (
    precision * 0.20 +
    impact * 0.35 +
    circumvention * 0.15 +
    visibility * 0.15 +
    speed * 0.15
  );

  const riskProfile = {
    precision: { score: precision, interpretation: precision > 3 ? "Targeted — limited collateral damage" : "Broad — significant spillover risk" },
    impact: { score: impact, interpretation: impact > 3 ? "HIGH PAIN — major economic disruption expected" : "Moderate-Low pain" },
    circumvention: { score: circumvention, interpretation: circumvention > 3 ? "Easy to route around — limited effectiveness" : "Difficult to circumvent — durable pressure" },
    visibility: { score: visibility, interpretation: visibility > 3 ? "High media attention — retaliation more likely" : "Low visibility — sustainable pressure" },
    speed: { score: speed, interpretation: speed > 3 ? "Fast deployment — immediate shock" : "Slow deployment — adaptation window available" }
  };

  const strategicUtility = inferStrategicUtility(impact, speed, circumvention);

  return {
    severityScore,
    riskProfile,
    strategicUtility,
    investmentImplications: mapInstrumentToInvestment(strategicUtility, impact)
  };
}

function inferStrategicUtility(impact, speed, circumvention) {
  if (speed >= 4 && impact >= 3) return { type: "PRESSURE_COERCION", label: "Pressure / Coercion", horizon: "Days to months" };
  if (impact >= 4 && circumvention <= 2) return { type: "ATTRITION_DESTRUCTION", label: "Attrition / Destruction", horizon: "Multi-year" };
  if (impact >= 3 && circumvention <= 3) return { type: "DISRUPTION_DEGRADATION", label: "Disruption / Degradation", horizon: "Months to years" };
  return { type: "DE_RISKING", label: "De-Risking / Autonomy", horizon: "Multi-year" };
}

function mapInstrumentToInvestment(utility, impact) {
  const implications = {
    PRESSURE_COERCION: {
      short_term: "Volatility spike — target sector equities sell off. Opportunity in supply chain alternatives.",
      long_term: "If resolved: reversal trade. If escalates: de-risking winners (domestic producers, alternative suppliers)."
    },
    DISRUPTION_DEGRADATION: {
      short_term: "Target sector tech/export stocks decline. Sender's domestic alternatives benefit.",
      long_term: "Supply chain restructuring winners. Friend-shoring beneficiaries (India, Mexico, SE Asia)."
    },
    ATTRITION_DESTRUCTION: {
      short_term: "Broad risk-off. Commodity supply disruptions possible.",
      long_term: "War economy dynamics: Defense, domestic energy, strategic minerals, domestic manufacturing."
    },
    DE_RISKING: {
      short_term: "Limited market impact. Policy certainty premium.",
      long_term: "Domestic industry subsidization winners. Reshoring beneficiaries. Supply chain diversification plays."
    }
  };

  return implications[utility.type] || implications.DE_RISKING;
}


// ============================================================
// TECHNICAL ANALYSIS OVERLAY
// ============================================================

/**
 * Maps macro cycle signals to technical confirmation patterns.
 * Bridges top-down macro view with bottom-up timing signals.
 */
function technicalConfirmationOverlay(rsi, macdSignal, bollingerPosition, cycleStage) {
  const signals = [];
  let confirmationCount = 0;

  // RSI interpretation
  if (rsi < 30) {
    signals.push({ type: "RSI_OVERSOLD", signal: "BULLISH", strength: "MODERATE", note: "RSI < 30 — potential reversal in deflationary bottom. Confirm with volume." });
    if (["DEPRESSION_EARLY", "MP3_DELEVERAGING"].includes(cycleStage)) confirmationCount++;
  } else if (rsi > 70) {
    signals.push({ type: "RSI_OVERBOUGHT", signal: "BEARISH", strength: "MODERATE", note: "RSI > 70 — bubble territory. Aligns with macro top signals." });
    if (["BUBBLE", "TOP"].includes(cycleStage)) confirmationCount++;
  }

  // MACD interpretation
  if (macdSignal === "BULLISH_CROSSOVER") {
    signals.push({ type: "MACD_BULLISH", signal: "BULLISH", strength: "MODERATE", note: "MACD crosses above signal line. Momentum shifting up." });
    if (["EARLY_CYCLE", "NORMALIZATION"].includes(cycleStage)) confirmationCount++;
  } else if (macdSignal === "BEARISH_CROSSOVER") {
    signals.push({ type: "MACD_BEARISH", signal: "BEARISH", strength: "MODERATE", note: "MACD crosses below signal line. Momentum deteriorating." });
    if (["TOP", "DEPRESSION_EARLY"].includes(cycleStage)) confirmationCount++;
  }

  // Bollinger Band interpretation
  if (bollingerPosition === "SQUEEZE") {
    signals.push({ type: "BB_SQUEEZE", signal: "VOLATILITY_INCOMING", strength: "HIGH", note: "Bollinger squeeze detected. Major move imminent — direction determined by macro setup." });
  } else if (bollingerPosition === "OUTSIDE_UPPER") {
    signals.push({ type: "BB_UPPER_BREAK", signal: "BEARISH_MEAN_REVERT", strength: "LOW", note: "Price above upper band. Not a short signal alone — only valid with macro bearish confluence." });
  }

  const overallConfirmation = confirmationCount >= 2 ? "STRONG_MACRO_TECHNICAL_ALIGNMENT" :
                              confirmationCount === 1 ? "PARTIAL_ALIGNMENT" : "TECHNICAL_DIVERGENCE";

  return {
    signals,
    confirmationCount,
    overallConfirmation,
    tradingNote: overallConfirmation === "STRONG_MACRO_TECHNICAL_ALIGNMENT"
      ? "High-conviction setup: macro cycle and technicals aligned. Acceptable to increase position sizing."
      : "Wait for additional confirmation. Size positions conservatively."
  };
}


// ============================================================
// MASTER ENGINE: FULL ANALYSIS PIPELINE
// ============================================================

/**
 * Runs complete analysis pipeline for a given country/asset configuration.
 * Returns full decisioning output across all five layers.
 */
function runFullAnalysis(config) {
  const {
    countryName,
    forces,
    debtParams,
    bubbleConditions,
    scenarioParams,
    geoInstrument,
    technicalParams
  } = config;

  const layer1 = computeFiveForces(forces);
  const layer2a = computeDebtSustainability(
    debtParams.nominalRate,
    debtParams.growthRate,
    debtParams.debtToIncome,
    debtParams.primaryBalance
  );
  const layer2b = detectBubble(bubbleConditions);
  const layer3 = generateScenario(scenarioParams);
  
  // Determine cycle stage from layers 1 & 2
  const cycleStage = determineCycleStage(layer1, layer2a, layer2b);
  const layer4 = generateDecisionMatrix(cycleStage, layer3.type, forces.internalOrder);
  
  const layer5 = geoInstrument ? scoreGeoeconomicInstrument(geoInstrument) : null;
  const technical = technicalParams
    ? technicalConfirmationOverlay(
        technicalParams.rsi,
        technicalParams.macdSignal,
        technicalParams.bollingerPosition,
        cycleStage
      )
    : null;

  // Match historical analogy
  const historicalAnalogy = matchHistoricalAnalogy(layer1, layer2a, layer3);

  return {
    country: countryName,
    timestamp: new Date().toISOString(),
    summary: {
      empireStage: layer1.empireStage,
      riskLevel: layer1.riskLevel,
      debtStatus: layer2a.status,
      mpStage: layer2a.mpStage,
      bubbleAlert: layer2b.isBubble,
      scenarioType: layer3.type,
      cycleStage,
      primaryAction: layer4.action,
      historicalAnalogy: historicalAnalogy.label
    },
    layers: { layer1, layer2a, layer2b, layer3, layer4, layer5, technical },
    historicalAnalogy,
    printingProbability: layer2a.printingProbability,
    topArbitrage: layer4.spiderMove
  };
}

function determineCycleStage(layer1, layer2a, layer2b) {
  if (layer2a.mpStage === "MP3") return "MP3_DELEVERAGING";
  if (layer1.empireStage.stage >= 5 && layer2a.status === "PONZI_FINANCE") return "DEPRESSION_EARLY";
  if (layer2b.isBubble && layer1.empireStage.stage >= 4) return "TOP";
  if (layer2b.score >= 4) return "BUBBLE";
  if (layer2a.status === "BEAUTIFUL_DELEVERAGING" && layer1.empireStage.stage <= 2) return "EARLY_CYCLE";
  if (layer1.empireStage.stage >= 5) return "DEPRESSION_EARLY";
  return "NORMALIZATION";
}

function matchHistoricalAnalogy(layer1, layer2a, layer3) {
  if (layer3.type === "INFLATIONARY_DEPRESSION") {
    return { id: "weimar_1920s", label: "Weimar Germany 1919–1923", confidence: "HIGH" };
  }
  if (layer2a.mpStage === "MP3" && layer1.empireStage.stage >= 5) {
    return { id: "us_1930s", label: "US 1933–1945", confidence: "HIGH" };
  }
  if (layer2a.debtToIncome > 2.0 && layer2a.iMinusG < 0.5) {
    return { id: "japan_1990_present", label: "Japan 1990–Present", confidence: "MODERATE" };
  }
  if (layer1.empireStage.stage >= 5) {
    return { id: "uk_post_wwii", label: "UK Post-WWII Decline", confidence: "MODERATE" };
  }
  return { id: "generic", label: "No strong historical analogy — monitor signals", confidence: "LOW" };
}


// Export for module use
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    computeFiveForces,
    computeDebtSustainability,
    detectBubble,
    generateScenario,
    generateDecisionMatrix,
    scoreGeoeconomicInstrument,
    technicalConfirmationOverlay,
    runFullAnalysis
  };
}
