/* =========================================================================
   INVESTIFY — SCRIPT.JS
   Digital Financial Literacy & Investment Simulator (Stage 1 Frontend)
   -------------------------------------------------------------------------
   - Client-side Login / Sign Up (Stage 2 Flask + SQLite replaces local auth)
   - 16 Famous Indian & Global Stocks (Educational Sample Data — Not Live)
   - Custom capital deposits/withdrawals & exact-amount or share-qty orders
   - Limit orders, realistic fee toggle, risk analyzer, goals, CSV export
   ========================================================================= */

"use strict";

/* -------------------------------------------------------------------------
   1. CONFIGURATION & SAMPLE CONSTANTS
   ------------------------------------------------------------------------- */
const APP_CONFIG = {
  usersKey: "investify_users_v3",
  sessionKey: "investify_session_v3",
  statePrefix: "investify_data_v3_",
  usdRate: 84.0,           // Sample INR per 1 USD conversion rate
  feeRate: 0.001,          // 0.10% estimated brokerage/STT when toggle is ON
  autoTickMs: 5000
};

/* 16 Famous Stocks — Sample / Educational Prices Only (NOT Live Market Data) */
const BASE_STOCKS = [
  {
    ticker: "RELIANCE",
    name: "Reliance Industries Ltd.",
    exchange: "NSE",
    sector: "Energy & Conglomerate",
    price: 2945.50,
    prevClose: 2908.20,
    pe: 27.4,
    eps: 107.50,
    roe: 9.8,
    debtEq: 0.42,
    beta: 1.08,
    divYield: 0.35,
    high52: 3218,
    low52: 2480,
    marketCapINR: "₹19.9 Lakh Cr",
    risk: "Medium",
    rating: "Strong Buy",
    desc: "India's largest conglomerate spanning Jio digital, retail, oil-to-chemicals, and green energy.",
    note: "Diversified cash flows from telecom and retail help balance cyclical energy margins.",
    history: [2860, 2875, 2890, 2882, 2901, 2908.2, 2945.5]
  },
  {
    ticker: "TCS",
    name: "Tata Consultancy Services",
    exchange: "NSE",
    sector: "IT & Software",
    price: 4128.00,
    prevClose: 4090.00,
    pe: 30.8,
    eps: 134.00,
    roe: 48.2,
    debtEq: 0.08,
    beta: 0.78,
    divYield: 1.45,
    high52: 4585,
    low52: 3590,
    marketCapINR: "₹14.9 Lakh Cr",
    risk: "Low",
    rating: "Buy",
    desc: "Global IT services, consulting, and business solutions leader from the Tata Group.",
    note: "High ROE and virtually zero debt make it a classic large-cap academic benchmark.",
    history: [4012, 4035, 4050, 4065, 4078, 4090, 4128]
  },
  {
    ticker: "HDFCBANK",
    name: "HDFC Bank Ltd.",
    exchange: "NSE",
    sector: "Banking & Finance",
    price: 1712.40,
    prevClose: 1694.80,
    pe: 19.6,
    eps: 87.30,
    roe: 16.4,
    debtEq: 0.0,
    beta: 1.05,
    divYield: 1.15,
    high52: 1845,
    low52: 1420,
    marketCapINR: "₹13.1 Lakh Cr",
    risk: "Low",
    rating: "Strong Buy",
    desc: "India's largest private-sector bank with extensive retail and corporate banking reach.",
    note: "Steady deposit growth and strong asset quality remain key metrics in banking analysis.",
    history: [1655, 1668, 1672, 1681, 1688, 1694.8, 1712.4]
  },
  {
    ticker: "INFY",
    name: "Infosys Ltd.",
    exchange: "NSE",
    sector: "IT & Software",
    price: 1864.25,
    prevClose: 1882.00,
    pe: 28.2,
    eps: 66.10,
    roe: 31.8,
    debtEq: 0.09,
    beta: 0.92,
    divYield: 2.10,
    high52: 2010,
    low52: 1490,
    marketCapINR: "₹7.7 Lakh Cr",
    risk: "Low",
    rating: "Buy",
    desc: "Leading digital services and AI-enabled consulting firm serving enterprises globally.",
    note: "Consistent dividend yield attracts both income-oriented and growth learners.",
    history: [1910, 1902, 1898, 1886, 1890, 1882, 1864.25]
  },
  {
    ticker: "ICICIBANK",
    name: "ICICI Bank Ltd.",
    exchange: "NSE",
    sector: "Banking & Finance",
    price: 1296.80,
    prevClose: 1278.40,
    pe: 19.1,
    eps: 67.90,
    roe: 18.2,
    debtEq: 0.0,
    beta: 1.12,
    divYield: 0.80,
    high52: 1368,
    low52: 1015,
    marketCapINR: "₹9.1 Lakh Cr",
    risk: "Medium",
    rating: "Strong Buy",
    desc: "Major private banking and financial services group with digital-first retail products.",
    note: "Strong net interest margins and improving credit cost ratio support earnings growth.",
    history: [1248, 1255, 1261, 1268, 1272, 1278.4, 1296.8]
  },
  {
    ticker: "SBIN",
    name: "State Bank of India",
    exchange: "NSE",
    sector: "Banking & Finance",
    price: 834.60,
    prevClose: 822.10,
    pe: 10.6,
    eps: 78.70,
    roe: 19.1,
    debtEq: 0.0,
    beta: 1.24,
    divYield: 1.65,
    high52: 912,
    low52: 645,
    marketCapINR: "₹7.4 Lakh Cr",
    risk: "Medium",
    rating: "Buy",
    desc: "India's largest public-sector commercial bank with unmatched nationwide branch presence.",
    note: "Relatively low P/E multiple compared to private banks illustrates valuation differences.",
    history: [802, 809, 814, 810, 818, 822.1, 834.6]
  },
  {
    ticker: "ITC",
    name: "ITC Ltd.",
    exchange: "NSE",
    sector: "Consumer & FMCG",
    price: 482.30,
    prevClose: 478.90,
    pe: 28.9,
    eps: 16.70,
    roe: 28.6,
    debtEq: 0.01,
    beta: 0.58,
    divYield: 2.85,
    high52: 528,
    low52: 405,
    marketCapINR: "₹6.0 Lakh Cr",
    risk: "Low",
    rating: "Buy",
    desc: "FMCG, packaged foods, hotels, paperboards, and agribusiness conglomerate.",
    note: "Low beta (0.58) and strong dividend yield make it a classic defensive stock example.",
    history: [471, 473, 476, 474, 477, 478.9, 482.3]
  },
  {
    ticker: "TATAMOTORS",
    name: "Tata Motors Ltd.",
    exchange: "NSE",
    sector: "Automotive & EV",
    price: 942.70,
    prevClose: 958.40,
    pe: 11.4,
    eps: 82.60,
    roe: 34.5,
    debtEq: 1.15,
    beta: 1.42,
    divYield: 0.65,
    high52: 1179,
    low52: 715,
    marketCapINR: "₹3.5 Lakh Cr",
    risk: "High",
    rating: "Hold",
    desc: "Leading Indian automaker spanning passenger EVs, commercial vehicles, and JLR luxury cars.",
    note: "Higher beta and leverage show cyclical auto sector volatility versus FMCG/IT.",
    history: [992, 985, 976, 970, 962, 958.4, 942.7]
  },
  {
    ticker: "BHARTIARTL",
    name: "Bharti Airtel Ltd.",
    exchange: "NSE",
    sector: "Telecom",
    price: 1648.90,
    prevClose: 1621.00,
    pe: 52.3,
    eps: 31.50,
    roe: 16.2,
    debtEq: 2.10,
    beta: 0.85,
    divYield: 0.50,
    high52: 1779,
    low52: 1180,
    marketCapINR: "₹9.4 Lakh Cr",
    risk: "Medium",
    rating: "Buy",
    desc: "Global telecommunications provider operating 5G, broadband, and enterprise connectivity.",
    note: "Capital-intensive telecom infrastructure leads to higher debt-to-equity ratios.",
    history: [1585, 1592, 1604, 1609, 1615, 1621, 1648.9]
  },
  {
    ticker: "SUNPHARMA",
    name: "Sun Pharmaceutical Ind.",
    exchange: "NSE",
    sector: "Healthcare",
    price: 1842.00,
    prevClose: 1824.50,
    pe: 39.2,
    eps: 47.00,
    roe: 16.8,
    debtEq: 0.05,
    beta: 0.55,
    divYield: 0.72,
    high52: 1960,
    low52: 1380,
    marketCapINR: "₹4.4 Lakh Cr",
    risk: "Low",
    rating: "Buy",
    desc: "India's largest specialty pharmaceutical company operating in 100+ countries.",
    note: "Defensive healthcare demand provides portfolio stability during economic slowdowns.",
    history: [1792, 1800, 1808, 1812, 1819, 1824.5, 1842]
  },
  {
    ticker: "AAPL",
    name: "Apple Inc.",
    exchange: "NASDAQ",
    sector: "Consumer & FMCG",
    price: 19236.00, // ≈ $229 sample equivalent
    prevClose: 18940.00,
    pe: 33.4,
    eps: 575.90,
    roe: 145.0,
    debtEq: 1.48,
    beta: 1.18,
    divYield: 0.45,
    high52: 21100,
    low52: 15200,
    marketCapINR: "₹289 Lakh Cr",
    risk: "Low",
    rating: "Strong Buy",
    desc: "Global consumer technology leader behind iPhone, Mac, Services, and wearables.",
    note: "Toggle currency to $ USD in the header to view global stocks in USD equivalent.",
    history: [18520, 18650, 18720, 18810, 18890, 18940, 19236]
  },
  {
    ticker: "MSFT",
    name: "Microsoft Corp.",
    exchange: "NASDAQ",
    sector: "IT & Software",
    price: 36792.00, // ≈ $438 sample equivalent
    prevClose: 36380.00,
    pe: 35.1,
    eps: 1048.20,
    roe: 37.4,
    debtEq: 0.29,
    beta: 0.90,
    divYield: 0.72,
    high52: 39400,
    low52: 31200,
    marketCapINR: "₹274 Lakh Cr",
    risk: "Low",
    rating: "Strong Buy",
    desc: "Enterprise software, Azure cloud infrastructure, productivity, and AI platform pioneer.",
    note: "Recurring enterprise subscriptions provide high revenue visibility and strong margins.",
    history: [35810, 35920, 36040, 36180, 36260, 36380, 36792]
  },
  {
    ticker: "NVDA",
    name: "NVIDIA Corp.",
    exchange: "NASDAQ",
    sector: "Semiconductors & AI",
    price: 11424.00, // ≈ $136 sample equivalent
    prevClose: 11108.00,
    pe: 54.6,
    eps: 209.20,
    roe: 98.5,
    debtEq: 0.17,
    beta: 1.68,
    divYield: 0.03,
    high52: 12800,
    low52: 5900,
    marketCapINR: "₹281 Lakh Cr",
    risk: "High",
    rating: "Strong Buy",
    desc: "Leading designer of GPUs and accelerated computing chips powering AI data centers.",
    note: "High beta (1.68) demonstrates rapid upside potential paired with sharp pullbacks.",
    history: [10620, 10780, 10910, 10860, 11020, 11108, 11424]
  },
  {
    ticker: "GOOGL",
    name: "Alphabet Inc. (Google)",
    exchange: "NASDAQ",
    sector: "IT & Software",
    price: 15876.00, // ≈ $189 sample equivalent
    prevClose: 15710.00,
    pe: 24.8,
    eps: 640.15,
    roe: 30.2,
    debtEq: 0.09,
    beta: 1.04,
    divYield: 0.42,
    high52: 17150,
    low52: 12100,
    marketCapINR: "₹195 Lakh Cr",
    risk: "Medium",
    rating: "Buy",
    desc: "Parent company of Google Search, YouTube, Android, Google Cloud, and AI research.",
    note: "Moderate P/E relative to big-tech peers with strong net cash balance sheet.",
    history: [15420, 15510, 15580, 15640, 15620, 15710, 15876]
  },
  {
    ticker: "AMZN",
    name: "Amazon.com Inc.",
    exchange: "NASDAQ",
    sector: "Consumer & FMCG",
    price: 18144.00, // ≈ $216 sample equivalent
    prevClose: 17960.00,
    pe: 42.5,
    eps: 426.90,
    roe: 22.8,
    debtEq: 0.58,
    beta: 1.15,
    divYield: 0.0,
    high52: 19400,
    low52: 13200,
    marketCapINR: "₹190 Lakh Cr",
    risk: "Medium",
    rating: "Buy",
    desc: "Global leader in e-commerce, digital advertising, logistics, and AWS cloud computing.",
    note: "Zero dividend—reinvests operating profits heavily into logistics and cloud expansion.",
    history: [17680, 17740, 17810, 17790, 17890, 17960, 18144]
  },
  {
    ticker: "TSLA",
    name: "Tesla Inc.",
    exchange: "NASDAQ",
    sector: "Automotive & EV",
    price: 29484.00, // ≈ $351 sample equivalent
    prevClose: 30120.00,
    pe: 86.2,
    eps: 342.00,
    roe: 19.4,
    debtEq: 0.19,
    beta: 1.92,
    divYield: 0.0,
    high52: 38900,
    low52: 14100,
    marketCapINR: "₹94 Lakh Cr",
    risk: "High",
    rating: "Hold",
    desc: "Electric vehicle, battery energy storage, solar, and autonomous mobility innovator.",
    note: "Extreme beta (1.92) & elevated P/E highlight speculative growth-stock volatility.",
    history: [31400, 31120, 30850, 30600, 30290, 30120, 29484]
  }
];

const BASE_INDICES = [
  { code: "NIFTY50", name: "NIFTY 50 (Sample)", value: 24182.45, changePct: 0.78, sub: "Indian large-cap benchmark" },
  { code: "SENSEX", name: "SENSEX (Sample)", value: 79640.10, changePct: 0.64, sub: "30 flagship companies" },
  { code: "NASDAQ", name: "NASDAQ 100 (Sample)", value: 21318.80, changePct: 1.24, sub: "Global tech benchmark" },
  { code: "BANKNIFTY", name: "BANK NIFTY (Sample)", value: 52490.30, changePct: -0.32, sub: "Banking sector gauge" }
];

const SECTOR_COLORS = {
  Cash: "#0b1f3a",
  "Energy & Conglomerate": "#059669",
  "IT & Software": "#2563eb",
  "Banking & Finance": "#0d9488",
  "Automotive & EV": "#f59e0b",
  "Consumer & FMCG": "#6366f1",
  Telecom: "#ec4899",
  Healthcare: "#14b8a6",
  "Semiconductors & AI": "#8b5cf6"
};

/* 8 Comprehensive BBA Financial Literacy Modules */
const MODULES = [
  {
    id: "budgeting",
    category: "Basics",
    duration: "5 min",
    title: "Budgeting & Emergency Funds",
    summary: "Apply the 50/30/20 framework and build liquid safety reserves before buying equities.",
    points: [
      "Split take-home income: 50% needs, 30% wants, 20% savings/investing.",
      "Hold 3–6 months of living expenses in liquid, low-risk accounts.",
      "Emergency buffers prevent forced selling during market downturns."
    ],
    quiz: {
      q: "Why should beginners build an emergency fund before buying stocks?",
      opts: ["To guarantee stock gains", "To avoid selling investments at a loss during emergencies", "To increase brokerage charges"],
      ans: 1
    }
  },
  {
    id: "compounding",
    category: "Basics",
    duration: "6 min",
    title: "Compound Interest & Rule of 72",
    summary: "Harness exponential wealth creation through time, consistency, and reinvested returns.",
    points: [
      "Compounding earns return on both principal and past accumulated earnings.",
      "Rule of 72: 72 ÷ annual return % ≈ years required to double money.",
      "Starting 5 years earlier often beats investing twice the amount later."
    ],
    quiz: {
      q: "Using Rule of 72, how many years to double money at 12% per annum?",
      opts: ["4 years", "6 years", "9 years"],
      ans: 1
    }
  },
  {
    id: "assets",
    category: "Investing",
    duration: "7 min",
    title: "Asset Classes & Allocation",
    summary: "Compare equity shares, bonds, gold, cash, and diversified index funds.",
    points: [
      "Equities offer long-term inflation-beating growth with higher short-term swings.",
      "Debt instruments provide stability and predictable coupon interest.",
      "Asset allocation drives a majority of long-term portfolio volatility."
    ],
    quiz: {
      q: "Which asset class gives partial ownership in a business?",
      opts: ["Equity Stock", "Savings Deposit", "Government Bond"],
      ans: 0
    }
  },
  {
    id: "orders",
    category: "Investing",
    duration: "6 min",
    title: "Market vs. Limit Orders",
    summary: "Master trade execution types, brokerage costs, STT, and slippage.",
    points: [
      "Market orders execute immediately at the best available simulated price.",
      "Limit orders execute only when price reaches your specified target or better.",
      "Small fees & taxes compound over frequent trading—track costs carefully."
    ],
    quiz: {
      q: "Which order type executes ONLY at your target price or better?",
      opts: ["Market Order", "Limit Order", "Random Order"],
      ans: 1
    }
  },
  {
    id: "fundamentals",
    category: "Analysis",
    duration: "8 min",
    title: "Fundamental Ratios (P/E, ROE, EPS)",
    summary: "Read company valuations like an equity analyst before investing capital.",
    points: [
      "P/E Ratio = Share Price ÷ EPS; compare peers within the same industry.",
      "ROE measures how efficiently a company turns shareholder equity into profit.",
      "High Debt-to-Equity elevates financial risk when interest rates rise."
    ],
    quiz: {
      q: "If a stock trades at ₹400 and EPS is ₹20, what is the P/E ratio?",
      opts: ["10", "20", "40"],
      ans: 1
    }
  },
  {
    id: "diversification",
    category: "Analysis",
    duration: "7 min",
    title: "Diversification & Portfolio Beta",
    summary: "Quantify systematic volatility (Beta) and protect against sector concentration.",
    points: [
      "Beta > 1 implies higher volatility than the broader market benchmark.",
      "Low-beta sectors (FMCG, Healthcare) buffer high-beta tech/EV swings.",
      "Avoid putting over 30–35% of capital into one stock or sector."
    ],
    quiz: {
      q: "A stock with Beta 1.8 is generally considered:",
      opts: ["More volatile than the market", "Risk-free", "Less volatile than cash"],
      ans: 0
    }
  },
  {
    id: "taxes",
    category: "Tax & Ethics",
    duration: "6 min",
    title: "Capital Gains & Investment Taxes",
    summary: "Learn STCG vs. LTCG concepts, dividends, and post-tax return planning.",
    points: [
      "Unrealized gains are paper profits; realized gains occur only upon selling.",
      "Holding periods differentiate short-term (STCG) from long-term (LTCG) taxes.",
      "Always evaluate investments on post-tax, inflation-adjusted real returns."
    ],
    quiz: {
      q: "When does a capital gain become 'realized'?",
      opts: ["When price rises on screen", "When you sell the asset", "When you star it in a watchlist"],
      ans: 1
    }
  },
  {
    id: "behavioral",
    category: "Tax & Ethics",
    duration: "6 min",
    title: "Behavioral Finance & Fraud Safety",
    summary: "Avoid herd mentality, FOMO, panic selling, and guaranteed-return scams.",
    points: [
      "FOMO drives investors to buy overheated peaks; panic causes selling lows.",
      "No legitimate regulated equity guarantees 'double money in 30 days'.",
      "Document investment thesis, goals, and risk tolerance before trading."
    ],
    quiz: {
      q: "Which is a classic red flag of a financial scam?",
      opts: ["Disclosing market risk", "Guaranteed huge returns with zero risk", "Recommending diversification"],
      ans: 1
    }
  }
];

/* -------------------------------------------------------------------------
   2. SIMPLE HASH HELPER (Works 100% offline including file:// URLs)
   Note: Stage 2 Python Flask backend will use bcrypt/werkzeug password hashes.
   ------------------------------------------------------------------------- */
function simpleHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "fl_" + (h >>> 0).toString(16);
}

/* -------------------------------------------------------------------------
   3. USER ACCOUNTS & PER-USER STATE STORAGE
   ------------------------------------------------------------------------- */
function getUsers() {
  try {
    const raw = localStorage.getItem(APP_CONFIG.usersKey);
    const list = raw ? JSON.parse(raw) : [];
    // Always ensure the built-in Demo Student account exists
    if (!list.some((u) => u.username === "bba_student")) {
      list.unshift({
        username: "bba_student",
        fullName: "BBA Demo Student",
        passwordHash: simpleHash("Investify@2026"),
        createdAt: "2026-01-01"
      });
      localStorage.setItem(APP_CONFIG.usersKey, JSON.stringify(list));
    }
    return list;
  } catch {
    return [{ username: "bba_student", fullName: "BBA Demo Student", passwordHash: simpleHash("Investify@2026") }];
  }
}

function saveUsers(users) {
  localStorage.setItem(APP_CONFIG.usersKey, JSON.stringify(users));
}

function createInitialUserState(startingCapital = 500000, isDemo = false) {
  const stocks = JSON.parse(JSON.stringify(BASE_STOCKS));
  const indices = JSON.parse(JSON.stringify(BASE_INDICES));
  const nowStr = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

  let holdings = {};
  let ledger = [];
  let cashBalance = Number(startingCapital);

  if (isDemo && startingCapital >= 200000) {
    // Seed realistic starter portfolio with famous Indian & global names
    const seedTrades = [
      { ticker: "RELIANCE", qty: 18, price: 2890 },
      { ticker: "TCS", qty: 10, price: 4050 },
      { ticker: "HDFCBANK", qty: 30, price: 1680 },
      { ticker: "AAPL", qty: 3, price: 18800 },
      { ticker: "NVDA", qty: 4, price: 10900 }
    ];
    let spent = 0;
    seedTrades.forEach((t, i) => {
      const stock = stocks.find((s) => s.ticker === t.ticker);
      const cost = t.qty * t.price;
      spent += cost;
      holdings[t.ticker] = { qty: t.qty, avgPrice: t.price };
      ledger.unshift({
        id: `SEED-${i}`,
        time: "Starter Portfolio",
        type: "BUY",
        desc: `${stock.name} (${t.ticker})`,
        qty: t.qty,
        price: t.price,
        charges: 0,
        amount: cost
      });
    });
    cashBalance = Number((startingCapital - spent).toFixed(2));
  }

  ledger.push({
    id: `DEP-${Date.now()}`,
    time: nowStr,
    type: "DEPOSIT",
    desc: "Initial Virtual Capital Deposit",
    qty: 0,
    price: 0,
    charges: 0,
    amount: Number(startingCapital)
  });

  return {
    currency: "INR",
    cashBalance,
    netDeposited: Number(startingCapital),
    realizedPL: 0,
    holdings,
    pendingOrders: [],
    ledger,
    watchlist: ["RELIANCE", "TCS", "AAPL", "NVDA"],
    goals: [
      { id: "g1", name: "Emergency Fund Reserve", target: 200000, years: 2 },
      { id: "g2", name: "Higher Studies / MBA Fund", target: 1200000, years: 5 }
    ],
    completedModules: isDemo ? ["budgeting", "compounding"] : [],
    watchedVideos: isDemo ? ["vid-compounding"] : [],
    masteredCards: isDemo ? ["fc1", "fc2"] : [],
    solvedCases: [],
    bestExamScore: null,
    stocks,
    indices,
    selectedTicker: "RELIANCE",
    tradeSide: "BUY",
    activeTF: "1M",
    activeLearnCat: "All",
    activeView: "overview"
  };
}

let currentUser = null;
let state = null;
let autoTickTimer = null;
let currentLessonId = null;

function loadUserState(username) {
  try {
    const raw = localStorage.getItem(APP_CONFIG.statePrefix + username);
    if (!raw) {
      const fresh = createInitialUserState(500000, username === "bba_student");
      localStorage.setItem(APP_CONFIG.statePrefix + username, JSON.stringify(fresh));
      return fresh;
    }
    return JSON.parse(raw);
  } catch {
    return createInitialUserState(500000, username === "bba_student");
  }
}

function saveState() {
  if (!currentUser || !state) return;
  try {
    localStorage.setItem(APP_CONFIG.statePrefix + currentUser.username, JSON.stringify(state));
  } catch (e) {
    console.warn("Storage quota warning:", e);
  }
}

/* -------------------------------------------------------------------------
   4. FORMATTING, CURRENCY & METRIC HELPERS
   ------------------------------------------------------------------------- */
function getFx() {
  return state && state.currency === "USD" ? 1 / APP_CONFIG.usdRate : 1;
}
function getCurrSymbol() {
  return state && state.currency === "USD" ? "$" : "₹";
}
function getLocale() {
  return state && state.currency === "USD" ? "en-US" : "en-IN";
}

function fmtMoney(inrVal, decimals = 2) {
  const converted = inrVal * getFx();
  const abs = Math.abs(converted).toLocaleString(getLocale(), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
  return `${converted < 0 ? "-" : ""}${getCurrSymbol()}${abs}`;
}

function fmtSignedMoney(inrVal) {
  const prefix = inrVal > 0 ? "+" : inrVal < 0 ? "-" : "";
  const converted = Math.abs(inrVal * getFx());
  return `${prefix}${getCurrSymbol()}${converted.toLocaleString(getLocale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function fmtPct(val) {
  return `${val > 0 ? "+" : ""}${val.toFixed(2)}%`;
}

function fmtShortMoney(inrVal) {
  const v = inrVal * getFx();
  const sym = getCurrSymbol();
  if (Math.abs(v) >= 10000000 && sym === "₹") return `${sym}${(v / 10000000).toFixed(2)}Cr`;
  if (Math.abs(v) >= 100000 && sym === "₹") return `${sym}${(v / 100000).toFixed(1)}L`;
  if (Math.abs(v) >= 1000000 && sym === "$") return `${sym}${(v / 1000000).toFixed(2)}M`;
  if (Math.abs(v) >= 1000) return `${sym}${(v / 1000).toFixed(1)}k`;
  return `${sym}${Math.round(v)}`;
}

function esc(t) {
  const d = document.createElement("div");
  d.textContent = String(t);
  return d.innerHTML;
}

function getStock(ticker) {
  return state.stocks.find((s) => s.ticker === ticker) || state.stocks[0];
}

function dayChgPct(stock) {
  return stock.prevClose ? ((stock.price - stock.prevClose) / stock.prevClose) * 100 : 0;
}

function calcMetrics() {
  let investedCost = 0;
  let marketValue = 0;
  let weightedBetaSum = 0;
  const sectors = {};

  Object.entries(state.holdings).forEach(([ticker, pos]) => {
    if (!pos || pos.qty <= 0) return;
    const s = getStock(ticker);
    const mv = pos.qty * s.price;
    investedCost += pos.qty * pos.avgPrice;
    marketValue += mv;
    weightedBetaSum += mv * s.beta;
    sectors[s.sector] = (sectors[s.sector] || 0) + mv;
  });

  const unrealizedPL = marketValue - investedCost;
  const totalPL = unrealizedPL + state.realizedPL;
  const netWorth = state.cashBalance + marketValue;
  const totalReturnPct = state.netDeposited > 0 ? ((netWorth - state.netDeposited) / state.netDeposited) * 100 : 0;
  const invReturnPct = investedCost > 0 ? (unrealizedPL / investedCost) * 100 : 0;
  const holdingsCount = Object.values(state.holdings).filter((p) => p && p.qty > 0).length;
  const portfolioBeta = marketValue > 0 ? weightedBetaSum / marketValue : 0;

  return { investedCost, marketValue, unrealizedPL, totalPL, netWorth, totalReturnPct, invReturnPct, sectors, holdingsCount, portfolioBeta };
}

function calcHealthScore() {
  const m = calcMetrics();
  const sectorCount = Object.keys(m.sectors).length;
  const divScore = Math.min(40, sectorCount * 10);

  let maxWeight = 0;
  if (m.marketValue > 0) {
    Object.values(m.sectors).forEach((v) => {
      maxWeight = Math.max(maxWeight, (v / m.marketValue) * 100);
    });
  }
  let concScore = m.holdingsCount === 0 ? 10 : maxWeight <= 30 ? 30 : maxWeight <= 45 ? 22 : maxWeight <= 65 ? 14 : 7;

  const cashPct = m.netWorth > 0 ? (state.cashBalance / m.netWorth) * 100 : 100;
  let cashScore = cashPct >= 10 && cashPct <= 35 ? 30 : cashPct >= 5 && cashPct <= 55 ? 22 : cashPct > 55 ? 15 : 10;

  const score = Math.round(divScore + concScore + cashScore);
  const grade = score >= 82 ? "Excellent" : score >= 65 ? "Well-Balanced" : score >= 45 ? "Moderate Risk" : "Needs Balance";

  const insights = [];
  if (sectorCount >= 4) insights.push({ cls: "good", text: `Strong sector spread: your capital spans ${sectorCount} distinct industries.` });
  else insights.push({ cls: "warn", text: `Low diversification: currently invested in ${sectorCount} sector(s). Aim for 4+ sectors.` });

  if (maxWeight > 45) insights.push({ cls: "warn", text: `Concentration warning: one sector accounts for ${maxWeight.toFixed(1)}% of your invested equity.` });
  else if (m.holdingsCount > 0) insights.push({ cls: "good", text: `Healthy concentration limit: largest sector weight is ${maxWeight.toFixed(1)}%.` });

  if (cashPct < 10) insights.push({ cls: "warn", text: `Low cash reserve (${cashPct.toFixed(1)}%). Consider holding 10–25% cash for buying dips.` });
  else if (cashPct > 60) insights.push({ cls: "", text: `High idle cash (${cashPct.toFixed(1)}%). Idle cash misses long-term compounding opportunities.` });
  else insights.push({ cls: "good", text: `Balanced liquidity: ${cashPct.toFixed(1)}% held in cash reserve.` });

  return { score, grade, divScore, concScore, cashScore, insights, maxWeight, cashPct };
}

function nowTimeLabel() {
  return new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

function toast(msg, type = "success") {
  const stack = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = `toast ${type === "error" ? "error" : ""}`;
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 3400);
}

/* -------------------------------------------------------------------------
   5. AUTHENTICATION FLOW (LOGIN / REGISTER / LOGOUT)
   ------------------------------------------------------------------------- */
function launchSession(user, remember = true) {
  currentUser = user;
  state = loadUserState(user.username);
  if (remember) localStorage.setItem(APP_CONFIG.sessionKey, user.username);
  else sessionStorage.setItem(APP_CONFIG.sessionKey, user.username);

  document.getElementById("authScreen").hidden = true;
  document.getElementById("appShell").hidden = false;

  const initials = user.fullName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "ST";
  document.getElementById("userAvatar").textContent = initials;
  document.getElementById("userDisplayName").textContent = user.fullName;
  document.getElementById("userDisplayHandle").textContent = `@${user.username}`;
  document.getElementById("welcomeHeading").textContent = `Welcome back, ${user.fullName.split(" ")[0]}!`;

  populateSelects();
  switchView(state.activeView || "overview");
  renderAll();
}

function logoutSession() {
  clearInterval(autoTickTimer);
  autoTickTimer = null;
  document.getElementById("autoTickToggle").checked = false;
  localStorage.removeItem(APP_CONFIG.sessionKey);
  sessionStorage.removeItem(APP_CONFIG.sessionKey);
  currentUser = null;
  state = null;
  document.getElementById("appShell").hidden = true;
  document.getElementById("authScreen").hidden = false;
  document.getElementById("loginPassword").value = "";
  toast("Signed out successfully.");
}

function bindAuth() {
  const tabLogin = document.getElementById("authTabLogin");
  const tabReg = document.getElementById("authTabRegister");
  const loginForm = document.getElementById("loginForm");
  const regForm = document.getElementById("registerForm");

  tabLogin.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabReg.classList.remove("active");
    loginForm.hidden = false;
    regForm.hidden = true;
  });
  tabReg.addEventListener("click", () => {
    tabReg.classList.add("active");
    tabLogin.classList.remove("active");
    regForm.hidden = false;
    loginForm.hidden = true;
  });

  document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const inp = document.getElementById(btn.dataset.togglePass);
      const isPass = inp.type === "password";
      inp.type = isPass ? "text" : "password";
      btn.textContent = isPass ? "Hide" : "Show";
    });
  });

  document.querySelectorAll("[data-reg-cap]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.getElementById("regCapital").value = chip.dataset.regCap;
    });
  });

  document.getElementById("fillDemoBtn").addEventListener("click", () => {
    document.getElementById("loginUsername").value = "bba_student";
    document.getElementById("loginPassword").value = "Investify@2026";
    const users = getUsers();
    const demo = users.find((u) => u.username === "bba_student");
    launchSession(demo, true);
    toast("Signed in with Demo Student Account!");
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("loginError");
    const username = document.getElementById("loginUsername").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const remember = document.getElementById("rememberMe").checked;

    const users = getUsers();
    const match = users.find((u) => u.username.toLowerCase() === username);
    if (!match || match.passwordHash !== simpleHash(password)) {
      err.textContent = "Invalid username or password. Try Demo Account: bba_student / Investify@2026";
      err.hidden = false;
      return;
    }
    err.hidden = true;
    launchSession(match, remember);
    toast(`Welcome back, ${match.fullName}!`);
  });

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("registerError");
    const fullName = document.getElementById("regFullName").value.trim();
    const username = document.getElementById("regUsername").value.trim().toLowerCase().replace(/\s+/g, "_");
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;
    const capital = Number(document.getElementById("regCapital").value);

    if (fullName.length < 2 || username.length < 3) {
      err.textContent = "Please enter your full name and a username (at least 3 characters).";
      err.hidden = false;
      return;
    }
    if (password.length < 6) {
      err.textContent = "Password must be at least 6 characters long.";
      err.hidden = false;
      return;
    }
    if (password !== confirm) {
      err.textContent = "Passwords do not match.";
      err.hidden = false;
      return;
    }
    if (!Number.isFinite(capital) || capital < 100) {
      err.textContent = "Enter a valid starting capital amount (minimum 100).";
      err.hidden = false;
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.username.toLowerCase() === username)) {
      err.textContent = "That username is already registered. Please choose another.";
      err.hidden = false;
      return;
    }

    const newUser = { username, fullName, passwordHash: simpleHash(password), createdAt: new Date().toISOString().slice(0, 10) };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem(APP_CONFIG.statePrefix + username, JSON.stringify(createInitialUserState(capital, false)));
    err.hidden = true;
    launchSession(newUser, true);
    toast(`Account created with ${fmtMoney(capital)} starting capital!`);
  });
}

/* -------------------------------------------------------------------------
   6. VIEW SWITCHING & GLOBAL SELECTS
   ------------------------------------------------------------------------- */
const VIEW_META = {
  overview: ["Executive Dashboard", "Simulated banking-grade portfolio overview • Sample data only"],
  markets: ["Famous Stocks Explorer", "16 Indian & global flagship companies (sample educational prices)"],
  simulator: ["Virtual Trading Desk", "Trade by exact amount or shares • Market & Limit orders"],
  portfolio: ["Portfolio & Ledger", "Holdings, pending limit orders, dividends & CSV export"],
  analytics: ["Risk & Analytics Lab", "Portfolio health score, diversification & beta analysis"],
  goals: ["Capital & Financial Goals", "Deposit any custom amount & track life goals"],
  academy: ["Investify Multimedia Academy", "Video Studio, 3D flashcards, case studies, mastery exam & certificate"],
  calculators: ["Financial Calculators", "SIP compounding, inflation-adjusted lump sum & EMI tools"]
};

function switchView(viewId) {
  if (!VIEW_META[viewId]) viewId = "overview";
  state.activeView = viewId;
  saveState();

  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${viewId}`).classList.add("active");

  document.querySelectorAll(".side-link").forEach((b) => b.classList.toggle("active", b.dataset.view === viewId));
  document.getElementById("pageTitle").textContent = VIEW_META[viewId][0];
  document.getElementById("pageSubtitle").textContent = VIEW_META[viewId][1];

  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function populateSelects() {
  const optsHtml = state.stocks
    .map((s) => `<option value="${s.ticker}">${s.ticker} — ${esc(s.name)} (${fmtMoney(s.price)})</option>`)
    .join("");
  document.getElementById("stockSelect").innerHTML = optsHtml;
  document.getElementById("stockSelect").value = state.selectedTicker;

  const compOpts = state.stocks.map((s) => `<option value="${s.ticker}">${s.ticker} (${s.exchange})</option>`).join("");
  const compA = document.getElementById("compareStockA");
  const compB = document.getElementById("compareStockB");
  const prevA = compA.value || "RELIANCE";
  const prevB = compB.value || "TCS";
  compA.innerHTML = compOpts;
  compB.innerHTML = compOpts;
  compA.value = prevA;
  compB.value = prevB;

  document.getElementById("stockDatalist").innerHTML = state.stocks
    .map((s) => `<option value="${s.ticker}">${esc(s.name)}</option>`)
    .join("");
}

/* -------------------------------------------------------------------------
   7. SVG CHARTS & TICKER TAPE
   ------------------------------------------------------------------------- */
function renderTicker() {
  const items = state.stocks
    .map((s) => {
      const chg = dayChgPct(s);
      return `<button type="button" class="ticker-item" data-tick-stock="${s.ticker}">
        <strong>${s.ticker}</strong>
        <span class="tabular-nums">${fmtMoney(s.price)}</span>
        <span class="${chg >= 0 ? "ticker-up" : "ticker-down"}">${fmtPct(chg)}</span>
      </button>`;
    })
    .join("");
  const track = document.getElementById("tickerTrack");
  track.innerHTML = items + items; // duplicate for seamless scrolling
  track.querySelectorAll("[data-tick-stock]").forEach((btn) => {
    btn.addEventListener("click", () => jumpToTrade(btn.dataset.tickStock, "BUY"));
  });
}

function buildLineChartSVG(values, labels, opts = {}) {
  const w = opts.width || 650;
  const h = opts.height || 215;
  const pL = opts.padLeft || 62;
  const pR = 16, pT = 16, pB = 28;
  const stroke = opts.stroke || "#059669";
  const gid = opts.gid || "gChart";

  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(max - min, min * 0.02 || 1);
  const yMin = min - span * 0.2;
  const yMax = max + span * 0.2;
  const plotW = w - pL - pR;
  const plotH = h - pT - pB;

  const pts = values.map((val, i) => ({
    x: pL + (i / Math.max(values.length - 1, 1)) * plotW,
    y: pT + ((yMax - val) / (yMax - yMin)) * plotH,
    val,
    label: labels[i] || ""
  }));

  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1].x.toFixed(1)},${(pT + plotH).toFixed(1)} L${pts[0].x.toFixed(1)},${(pT + plotH).toFixed(1)} Z`;

  let grid = "";
  for (let i = 0; i <= 3; i++) {
    const y = pT + (i / 3) * plotH;
    const tv = yMax - (i / 3) * (yMax - yMin);
    grid += `<line x1="${pL}" y1="${y.toFixed(1)}" x2="${w - pR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="4 4"/>
      <text x="${pL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="11">${fmtShortMoney(tv)}</text>`;
  }

  const xLabels = pts.map((p) => `<text x="${p.x.toFixed(1)}" y="${h - 7}" text-anchor="middle" fill="#64748b" font-size="11">${esc(p.label)}</text>`).join("");
  const dots = pts.map((p) => `<circle class="c-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="${stroke}" stroke="#fff" stroke-width="2" data-lbl="${esc(p.label)}" data-val="${fmtMoney(p.val)}"/>`).join("");

  return `<svg viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${stroke}" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="${stroke}" stop-opacity="0.01"/>
    </linearGradient></defs>
    ${grid}<path d="${area}" fill="url(#${gid})"/><path d="${line}" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>${xLabels}${dots}
  </svg>`;
}

function attachTooltips(wrap) {
  let tip = wrap.querySelector(".chart-tooltip");
  if (!tip) {
    tip = document.createElement("div");
    tip.className = "chart-tooltip";
    tip.hidden = true;
    wrap.appendChild(tip);
  }
  wrap.querySelectorAll(".c-dot").forEach((dot) => {
    dot.addEventListener("mouseenter", () => {
      const wr = wrap.getBoundingClientRect();
      const dr = dot.getBoundingClientRect();
      tip.textContent = `${dot.dataset.lbl}: ${dot.dataset.val}`;
      tip.style.left = `${dr.left - wr.left + dr.width / 2}px`;
      tip.style.top = `${dr.top - wr.top}px`;
      tip.hidden = false;
    });
    dot.addEventListener("mouseleave", () => { tip.hidden = true; });
  });
}

function sparklineSVG(hist, up) {
  const w = 84, h = 24;
  const min = Math.min(...hist), max = Math.max(...hist);
  const range = Math.max(max - min, 0.01);
  const pts = hist.map((v, i) => `${((i / (hist.length - 1)) * w).toFixed(1)},${(h - 3 - ((v - min) / range) * (h - 6)).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:inline-block"><polyline fill="none" stroke="${up ? "#059669" : "#dc2626"}" stroke-width="2" points="${pts}"/></svg>`;
}

/* -------------------------------------------------------------------------
   8. RENDER OVERVIEW DASHBOARD
   ------------------------------------------------------------------------- */
function renderOverview() {
  const m = calcMetrics();
  const h = calcHealthScore();
  const cashShare = m.netWorth > 0 ? (state.cashBalance / m.netWorth) * 100 : 100;

  document.getElementById("headerCashValue").textContent = fmtMoney(state.cashBalance);
  document.getElementById("currencyFlag").textContent = state.currency === "USD" ? "$ USD" : "₹ INR";
  document.getElementById("kpiCash").textContent = fmtMoney(state.cashBalance);
  document.getElementById("kpiCashPct").textContent = `${cashShare.toFixed(1)}% of net worth`;
  document.getElementById("kpiInvested").textContent = fmtMoney(m.marketValue);
  document.getElementById("kpiCostBadge").textContent = `Cost: ${fmtShortMoney(m.investedCost)}`;
  document.getElementById("kpiHoldingCount").textContent = `${m.holdingsCount} stocks`;

  const plEl = document.getElementById("kpiPL");
  plEl.textContent = fmtSignedMoney(m.totalPL);
  plEl.className = `kpi-value tabular-nums ${m.totalPL >= 0 ? "text-green" : "text-red"}`;
  const plBadge = document.getElementById("kpiPLPct");
  plBadge.textContent = fmtPct(m.invReturnPct);
  plBadge.className = `badge ${m.totalPL >= 0 ? "badge-green" : "badge-red"}`;

  document.getElementById("kpiNetWorth").textContent = fmtMoney(m.netWorth);
  const retBadge = document.getElementById("kpiReturnBadge");
  retBadge.textContent = `Return: ${fmtPct(m.totalReturnPct)}`;
  retBadge.className = `badge ${m.totalReturnPct >= 0 ? "badge-green-solid" : "badge-red"}`;

  // Indices
  document.getElementById("overviewIndices").innerHTML = state.indices
    .map((idx) => {
      const up = idx.changePct >= 0;
      return `<article class="index-card">
        <div class="index-top"><strong>${esc(idx.name)}</strong><span class="badge ${up ? "badge-green" : "badge-red"}">${up ? "▲" : "▼"} ${fmtPct(idx.changePct)}</span></div>
        <p class="index-val tabular-nums">${idx.value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        <p class="index-sub">${esc(idx.sub)}</p>
      </article>`;
    })
    .join("");

  // Portfolio Trajectory Chart
  const base = Math.max(state.netDeposited, 1);
  const diff = m.netWorth - base;
  const tfMap = {
    "7D": { l: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Now"], w: [0.2, 0.35, 0.28, 0.55, 0.72, 0.88, 1] },
    "1M": { l: ["W1", "D5", "D10", "D15", "D20", "D25", "Now"], w: [0, 0.25, 0.16, 0.48, 0.42, 0.8, 1] },
    "3M": { l: ["M1", "W6", "M2", "W10", "M2.6", "M2.8", "Now"], w: [-0.2, 0.12, 0.3, 0.22, 0.65, 0.86, 1] },
    "1Y": { l: ["Q1", "Apr", "Jun", "Aug", "Oct", "Nov", "Now"], w: [-0.6, -0.25, 0.1, 0.4, 0.65, 0.86, 1] }
  };
  const cfg = tfMap[state.activeTF] || tfMap["1M"];
  const vals = cfg.w.map((wt) => Math.max(0, base + diff * wt));
  const chartWrap = document.getElementById("portfolioChartWrap");
  chartWrap.innerHTML = buildLineChartSVG(vals, cfg.l, { gid: "pfGrad", stroke: diff >= 0 ? "#059669" : "#dc2626" });
  attachTooltips(chartWrap);

  // Donut Allocation
  const segs = [{ label: "Cash", val: state.cashBalance, color: SECTOR_COLORS.Cash }];
  Object.entries(m.sectors).forEach(([sec, v]) => segs.push({ label: sec, val: v, color: SECTOR_COLORS[sec] || "#059669" }));
  const total = Math.max(m.netWorth, 1);
  const r = 56, cx = 75, cy = 75, circ = 2 * Math.PI * r;
  let off = 0;
  const arcs = segs.filter((s) => s.val > 0).map((s) => {
    const dash = (s.val / total) * circ;
    const out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="20" stroke-dasharray="${dash.toFixed(1)} ${(circ - dash).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    off += dash;
    return out;
  }).join("");
  document.getElementById("allocationDonut").innerHTML = `<svg viewBox="0 0 150 150" width="150" height="150">${arcs}<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="18" font-weight="800" fill="#0b1f3a">${((m.marketValue / total) * 100).toFixed(0)}%</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10" fill="#64748b" font-weight="600">Invested</text></svg>`;
  document.getElementById("allocationLegend").innerHTML = segs.map((s) => `<li><span class="legend-left"><span class="swatch" style="background:${s.color}"></span>${esc(s.label)}</span><strong class="tabular-nums">${((s.val / total) * 100).toFixed(1)}%</strong></li>`).join("");

  // Health mini
  const ring = document.getElementById("overviewHealthRing");
  const ringColor = h.score >= 70 ? "#059669" : h.score >= 45 ? "#d97706" : "#dc2626";
  ring.style.background = `conic-gradient(${ringColor} ${h.score * 3.6}deg, #e2e8f0 0deg)`;
  ring.innerHTML = `<strong>${h.score}</strong>`;
  document.getElementById("overviewHealthGrade").textContent = h.grade;
  document.getElementById("overviewHealthTip").textContent = h.insights[0].text;

  // Top Movers
  const movers = [...state.stocks].sort((a, b) => dayChgPct(b) - dayChgPct(a)).slice(0, 4);
  document.getElementById("topMoversList").innerHTML = movers.map((s) => {
    const chg = dayChgPct(s);
    return `<li class="compact-item" data-jump-stock="${s.ticker}"><div><strong>${s.ticker}</strong><small>${esc(s.name)}</small></div><div class="text-right"><strong class="tabular-nums">${fmtMoney(s.price)}</strong><span class="badge ${chg >= 0 ? "badge-green" : "badge-red"}">${fmtPct(chg)}</span></div></li>`;
  }).join("");

  // Watchlist Mini
  const wl = state.watchlist.map((t) => getStock(t)).slice(0, 4);
  document.getElementById("watchlistMiniList").innerHTML = wl.length
    ? wl.map((s) => {
        const chg = dayChgPct(s);
        return `<li class="compact-item" data-jump-stock="${s.ticker}"><div><strong>★ ${s.ticker}</strong><small>${s.exchange}</small></div><div class="text-right"><strong class="tabular-nums">${fmtMoney(s.price)}</strong><span class="badge ${chg >= 0 ? "badge-green" : "badge-red"}">${fmtPct(chg)}</span></div></li>`;
      }).join("")
    : `<li class="empty-cell">No starred stocks yet.</li>`;

  document.querySelectorAll("[data-jump-stock]").forEach((el) => {
    el.addEventListener("click", () => jumpToTrade(el.dataset.jumpStock, "BUY"));
  });
}

/* -------------------------------------------------------------------------
   9. FAMOUS MARKETS TABLE & SIDE-BY-SIDE COMPARE TOOL
   ------------------------------------------------------------------------- */
function renderMarkets() {
  const q = document.getElementById("marketSearch").value.trim().toLowerCase();
  const ex = document.getElementById("exchangeFilter").value;
  const sec = document.getElementById("sectorFilter").value;
  const sort = document.getElementById("marketSort").value;

  let list = state.stocks.filter((s) => {
    const matchQ = !q || s.name.toLowerCase().includes(q) || s.ticker.toLowerCase().includes(q) || s.sector.toLowerCase().includes(q);
    const matchEx = ex === "All" || (ex === "WATCHLIST" ? state.watchlist.includes(s.ticker) : s.exchange === ex);
    const matchSec = sec === "All" || s.sector === sec;
    return matchQ && matchEx && matchSec;
  });

  list.sort((a, b) => {
    if (sort === "gainers") return dayChgPct(b) - dayChgPct(a);
    if (sort === "losers") return dayChgPct(a) - dayChgPct(b);
    if (sort === "priceDesc") return b.price - a.price;
    if (sort === "priceAsc") return a.price - b.price;
    if (sort === "peAsc") return a.pe - b.pe;
    return a.name.localeCompare(b.name);
  });

  const tbody = document.getElementById("marketTableBody");
  tbody.innerHTML = list.length
    ? list.map((s) => {
        const chg = dayChgPct(s);
        const up = chg >= 0;
        const starred = state.watchlist.includes(s.ticker);
        const ratingCls = s.rating === "Strong Buy" ? "badge-green" : s.rating === "Buy" ? "badge-blue" : "badge-amber";
        return `<tr>
          <td class="text-center"><button type="button" class="star-btn ${starred ? "active" : ""}" data-watch="${s.ticker}" title="Toggle watchlist">${starred ? "★" : "☆"}</button></td>
          <td><div class="company-cell"><strong>${esc(s.name)}</strong><small>${s.ticker}</small></div></td>
          <td><span class="badge ${s.exchange === "NASDAQ" ? "badge-blue" : "badge-neutral"}">${s.exchange}</span></td>
          <td><span class="sector-pill">${esc(s.sector)}</span></td>
          <td class="text-right tabular-nums"><strong>${fmtMoney(s.price)}</strong></td>
          <td class="text-right"><span class="badge ${up ? "badge-green" : "badge-red"}">${fmtPct(chg)}</span></td>
          <td class="text-center">${sparklineSVG(s.history, up)}</td>
          <td class="text-right tabular-nums">${s.pe.toFixed(1)}</td>
          <td><span class="badge ${ratingCls}">${esc(s.rating)}</span></td>
          <td class="text-right"><button type="button" class="btn btn-primary btn-sm" data-trade-btn="${s.ticker}">Trade</button></td>
        </tr>`;
      }).join("")
    : `<tr><td colspan="10" class="empty-cell">No matching stocks found.</td></tr>`;

  tbody.querySelectorAll("[data-watch]").forEach((b) => {
    b.addEventListener("click", () => {
      const t = b.dataset.watch;
      if (state.watchlist.includes(t)) state.watchlist = state.watchlist.filter((x) => x !== t);
      else state.watchlist.push(t);
      saveState();
      renderMarkets();
      renderOverview();
    });
  });
  tbody.querySelectorAll("[data-trade-btn]").forEach((b) => {
    b.addEventListener("click", () => jumpToTrade(b.dataset.tradeBtn, "BUY"));
  });

  renderCompare();
}

function renderCompare() {
  const a = getStock(document.getElementById("compareStockA").value);
  const b = getStock(document.getElementById("compareStockB").value);
  document.getElementById("compareResultGrid").innerHTML = [a, b].map((s) => {
    const chg = dayChgPct(s);
    return `<div class="compare-card">
      <div class="pill-row"><span class="ticker-badge">${s.ticker}</span><span class="badge badge-blue">${s.exchange}</span><span class="badge ${chg >= 0 ? "badge-green" : "badge-red"}">${fmtPct(chg)}</span></div>
      <h4>${esc(s.name)}</h4>
      <ul class="compare-rows">
        <li><span>Sample Price</span><strong class="tabular-nums">${fmtMoney(s.price)}</strong></li>
        <li><span>Sector</span><strong>${esc(s.sector)}</strong></li>
        <li><span>P/E Ratio</span><strong class="tabular-nums">${s.pe.toFixed(1)}</strong></li>
        <li><span>EPS (TTM)</span><strong class="tabular-nums">${fmtMoney(s.eps)}</strong></li>
        <li><span>ROE</span><strong class="tabular-nums">${s.roe.toFixed(1)}%</strong></li>
        <li><span>Dividend Yield</span><strong class="tabular-nums">${s.divYield.toFixed(2)}%</strong></li>
        <li><span>Debt / Equity</span><strong class="tabular-nums">${s.debtEq.toFixed(2)}</strong></li>
        <li><span>Beta (Volatility)</span><strong class="tabular-nums">${s.beta.toFixed(2)}</strong></li>
        <li><span>Analyst Rating</span><strong>${esc(s.rating)}</strong></li>
      </ul>
    </div>`;
  }).join("");
}

/* -------------------------------------------------------------------------
   10. TRADING DESK (EXACT AMOUNT OR SHARES + MARKET / LIMIT ORDERS)
   ------------------------------------------------------------------------- */
function getOrderPreview() {
  const stock = getStock(state.selectedTicker);
  const side = state.tradeSide;
  const orderType = document.getElementById("orderType").value;
  const mode = document.getElementById("inputMode").value;
  const useFees = document.getElementById("realisticFeesToggle").checked;
  const limitRaw = Number(document.getElementById("limitPriceInput").value) / getFx();
  const execPrice = orderType === "LIMIT" && limitRaw > 0 ? limitRaw : stock.price;

  let qty = 0;
  if (mode === "AMOUNT") {
    const amtInr = (Number(document.getElementById("orderAmountInput").value) || 0) / getFx();
    qty = Math.floor(amtInr / execPrice);
  } else {
    qty = Math.floor(Number(document.getElementById("orderQtyInput").value) || 0);
  }
  const subtotal = Math.max(0, qty * execPrice);
  const charges = useFees ? Number((subtotal * APP_CONFIG.feeRate).toFixed(2)) : 0;
  const netTotal = side === "BUY" ? subtotal + charges : Math.max(0, subtotal - charges);
  return { stock, side, orderType, execPrice, qty, subtotal, charges, netTotal };
}

function renderSimulator() {
  const s = getStock(state.selectedTicker);
  const owned = state.holdings[s.ticker]?.qty || 0;
  const isBuy = state.tradeSide === "BUY";
  const orderType = document.getElementById("orderType").value;
  const mode = document.getElementById("inputMode").value;

  document.getElementById("tabBuy").classList.toggle("active", isBuy);
  document.getElementById("tabSell").classList.toggle("active", !isBuy);
  document.getElementById("limitPriceGroup").hidden = orderType !== "LIMIT";
  document.getElementById("orderAmountGroup").hidden = mode !== "AMOUNT";
  document.getElementById("orderQtyGroup").hidden = mode !== "SHARES";
  document.getElementById("orderAmountLabel").textContent = `Enter ANY Amount (${getCurrSymbol()})`;

  document.getElementById("ticketPrice").textContent = fmtMoney(s.price);
  document.getElementById("ticketOwned").textContent = `${owned} shares`;

  const p = getOrderPreview();
  document.getElementById("sumShares").textContent = `${p.qty} shares`;
  document.getElementById("sumSubtotal").textContent = fmtMoney(p.subtotal);
  document.getElementById("sumCharges").textContent = fmtMoney(p.charges);
  document.getElementById("sumNetLabel").textContent = isBuy ? "Total Payable" : "Est. Net Proceeds";
  document.getElementById("sumTotal").textContent = fmtMoney(p.netTotal);
  const postCash = isBuy ? state.cashBalance - p.netTotal : state.cashBalance + p.netTotal;
  document.getElementById("sumPostCash").textContent = fmtMoney(postCash);
  document.getElementById("sumPostCash").className = `tabular-nums ${postCash < 0 ? "text-red" : "text-green"}`;

  const submitBtn = document.getElementById("submitOrderBtn");
  submitBtn.className = `btn btn-block btn-lg ${isBuy ? "btn-primary" : "btn-danger"}`;
  submitBtn.textContent = `${orderType === "LIMIT" ? "Place Limit" : "Execute Market"} ${isBuy ? "Buy" : "Sell"} (${s.ticker})`;
  document.getElementById("tradeError").hidden = true;

  // Deep-dive panel
  const chg = dayChgPct(s);
  document.getElementById("detailTicker").textContent = s.ticker;
  document.getElementById("detailExchange").textContent = `${s.exchange} Sample`;
  document.getElementById("detailSector").textContent = s.sector;
  document.getElementById("detailRating").textContent = s.rating;
  document.getElementById("detailName").textContent = s.name;
  document.getElementById("detailDesc").textContent = s.desc;
  document.getElementById("detailPrice").textContent = fmtMoney(s.price);
  const dChg = document.getElementById("detailChange");
  dChg.textContent = `${chg >= 0 ? "▲" : "▼"} ${fmtPct(chg)} today`;
  dChg.className = `badge ${chg >= 0 ? "badge-green" : "badge-red"}`;

  document.getElementById("detailLow52").textContent = fmtMoney(s.low52, 0);
  document.getElementById("detailHigh52").textContent = fmtMoney(s.high52, 0);
  const posPct = Math.max(0, Math.min(100, ((s.price - s.low52) / Math.max(s.high52 - s.low52, 1)) * 100));
  document.getElementById("detailRangeMarker").style.left = `${posPct.toFixed(1)}%`;

  document.getElementById("detailCap").textContent = s.marketCapINR;
  document.getElementById("detailPE").textContent = s.pe.toFixed(1);
  document.getElementById("detailEPS").textContent = fmtMoney(s.eps);
  document.getElementById("detailROE").textContent = `${s.roe.toFixed(1)}%`;
  document.getElementById("detailYield").textContent = `${s.divYield.toFixed(2)}%`;
  document.getElementById("detailDebt").textContent = s.debtEq.toFixed(2);
  document.getElementById("detailBeta").textContent = s.beta.toFixed(2);
  document.getElementById("detailRisk").textContent = s.risk;
  document.getElementById("detailNote").textContent = s.note;

  const sc = document.getElementById("selectedStockChart");
  sc.innerHTML = buildLineChartSVG(s.history, ["D-6", "D-5", "D-4", "D-3", "D-2", "Prev", "Now"], {
    height: 185,
    gid: "selStockGrad",
    stroke: chg >= 0 ? "#059669" : "#dc2626"
  });
  attachTooltips(sc);
}

function executeTrade(side, ticker, qty, execPrice, charges, label = "") {
  const stock = getStock(ticker);
  const subtotal = qty * execPrice;
  if (side === "BUY") {
    const total = subtotal + charges;
    if (total > state.cashBalance) return { ok: false, msg: `Insufficient cash! Need ${fmtMoney(total)}, available ${fmtMoney(state.cashBalance)}.` };
    const existing = state.holdings[ticker];
    if (existing && existing.qty > 0) {
      const nq = existing.qty + qty;
      const avg = (existing.qty * existing.avgPrice + subtotal) / nq;
      state.holdings[ticker] = { qty: nq, avgPrice: Number(avg.toFixed(2)) };
    } else {
      state.holdings[ticker] = { qty, avgPrice: execPrice };
    }
    state.cashBalance = Number((state.cashBalance - total).toFixed(2));
    state.ledger.unshift({ id: `TX-${Date.now()}`, time: nowTimeLabel(), type: "BUY", desc: `${stock.name} (${ticker})${label}`, qty, price: execPrice, charges, amount: total });
    return { ok: true, msg: `Bought ${qty} ${ticker} @ ${fmtMoney(execPrice)}` };
  } else {
    const existing = state.holdings[ticker];
    if (!existing || existing.qty < qty) return { ok: false, msg: `Not enough ${ticker} shares owned (you own ${existing ? existing.qty : 0}).` };
    const net = Math.max(0, subtotal - charges);
    const realized = (execPrice - existing.avgPrice) * qty - charges;
    state.realizedPL = Number((state.realizedPL + realized).toFixed(2));
    existing.qty -= qty;
    if (existing.qty === 0) delete state.holdings[ticker];
    state.cashBalance = Number((state.cashBalance + net).toFixed(2));
    state.ledger.unshift({ id: `TX-${Date.now()}`, time: nowTimeLabel(), type: "SELL", desc: `${stock.name} (${ticker})${label}`, qty, price: execPrice, charges, amount: net });
    return { ok: true, msg: `Sold ${qty} ${ticker} (${fmtSignedMoney(realized)} realized P&L)` };
  }
}

function handleTradeSubmit(e) {
  e.preventDefault();
  const err = document.getElementById("tradeError");
  const p = getOrderPreview();

  if (p.qty <= 0) {
    err.textContent = `Amount is below 1 share price (${fmtMoney(p.execPrice)}). Increase your amount or quantity.`;
    err.hidden = false;
    return;
  }

  if (p.orderType === "LIMIT") {
    const lp = Number(document.getElementById("limitPriceInput").value) / getFx();
    if (!Number.isFinite(lp) || lp <= 0) {
      err.textContent = "Please enter a valid target Limit Price.";
      err.hidden = false;
      return;
    }
    state.pendingOrders.unshift({
      id: `ORD-${Date.now()}`,
      created: nowTimeLabel(),
      side: p.side,
      ticker: p.stock.ticker,
      qty: p.qty,
      targetPrice: lp,
      charges: p.charges
    });
    saveState();
    renderAll();
    toast(`Limit ${p.side} order queued for ${p.qty} ${p.stock.ticker} @ ${fmtMoney(lp)}`);
    return;
  }

  const res = executeTrade(p.side, p.stock.ticker, p.qty, p.execPrice, p.charges);
  if (!res.ok) {
    err.textContent = res.msg;
    err.hidden = false;
    toast(res.msg, "error");
    return;
  }
  saveState();
  renderAll();
  toast(res.msg);
}

function checkPendingLimitOrders() {
  const remaining = [];
  state.pendingOrders.forEach((ord) => {
    const s = getStock(ord.ticker);
    const hit = (ord.side === "BUY" && s.price <= ord.targetPrice) || (ord.side === "SELL" && s.price >= ord.targetPrice);
    if (hit) {
      const res = executeTrade(ord.side, ord.ticker, ord.qty, s.price, ord.charges, " [Limit Filled]");
      if (res.ok) toast(`Limit order filled: ${res.msg}`);
      else remaining.push(ord);
    } else {
      remaining.push(ord);
    }
  });
  state.pendingOrders = remaining;
}

function jumpToTrade(ticker, side = "BUY") {
  state.selectedTicker = ticker;
  state.tradeSide = side;
  document.getElementById("stockSelect").value = ticker;
  switchView("simulator");
  renderSimulator();
}

/* -------------------------------------------------------------------------
   11. PORTFOLIO, LEDGER, DIVIDENDS & CSV EXPORT
   ------------------------------------------------------------------------- */
function renderPortfolio() {
  const m = calcMetrics();
  const entries = Object.entries(state.holdings).filter(([, p]) => p && p.qty > 0);
  document.getElementById("holdingsCountPill").textContent = entries.length;
  document.getElementById("pendingCountPill").textContent = state.pendingOrders.length;
  document.getElementById("ledgerCountPill").textContent = state.ledger.length;

  document.getElementById("holdingsTableBody").innerHTML = entries.length
    ? entries.map(([t, pos]) => {
        const s = getStock(t);
        const mv = pos.qty * s.price;
        const pnl = mv - pos.qty * pos.avgPrice;
        const pnlPct = (pnl / (pos.qty * pos.avgPrice)) * 100;
        const wt = m.marketValue > 0 ? (mv / m.marketValue) * 100 : 0;
        return `<tr>
          <td><div class="company-cell"><strong>${esc(s.name)}</strong><small>${t} • ${s.exchange}</small></div></td>
          <td class="text-right tabular-nums"><strong>${pos.qty}</strong></td>
          <td class="text-right tabular-nums">${fmtMoney(pos.avgPrice)}</td>
          <td class="text-right tabular-nums">${fmtMoney(s.price)}</td>
          <td class="text-right tabular-nums"><strong>${fmtMoney(mv)}</strong></td>
          <td class="text-right tabular-nums">${wt.toFixed(1)}%</td>
          <td class="text-right tabular-nums"><strong class="${pnl >= 0 ? "text-green" : "text-red"}">${fmtSignedMoney(pnl)}</strong><br><small class="${pnl >= 0 ? "text-green" : "text-red"}">${fmtPct(pnlPct)}</small></td>
          <td class="text-right"><button type="button" class="btn btn-secondary btn-sm" data-sell-pos="${t}">Sell</button></td>
        </tr>`;
      }).join("")
    : `<tr><td colspan="8" class="empty-cell">No holdings yet. Head to the Trading Desk to buy famous stocks.</td></tr>`;

  document.querySelectorAll("[data-sell-pos]").forEach((b) => {
    b.addEventListener("click", () => jumpToTrade(b.dataset.sellPos, "SELL"));
  });

  document.getElementById("pendingOrdersBody").innerHTML = state.pendingOrders.length
    ? state.pendingOrders.map((o) => {
        const s = getStock(o.ticker);
        return `<tr>
          <td>${esc(o.created)}</td>
          <td><span class="badge ${o.side === "BUY" ? "badge-green" : "badge-red"}">${o.side}</span></td>
          <td><strong>${o.ticker}</strong></td>
          <td class="text-right tabular-nums">${o.qty}</td>
          <td class="text-right tabular-nums">${fmtMoney(o.targetPrice)}</td>
          <td class="text-right tabular-nums">${fmtMoney(s.price)}</td>
          <td class="text-right"><button type="button" class="btn btn-secondary btn-sm" data-cancel-ord="${o.id}">Cancel</button></td>
        </tr>`;
      }).join("")
    : `<tr><td colspan="7" class="empty-cell">No pending Limit Orders.</td></tr>`;

  document.querySelectorAll("[data-cancel-ord]").forEach((b) => {
    b.addEventListener("click", () => {
      state.pendingOrders = state.pendingOrders.filter((o) => o.id !== b.dataset.cancelOrd);
      saveState();
      renderPortfolio();
      toast("Pending order cancelled.");
    });
  });

  document.getElementById("ledgerTableBody").innerHTML = state.ledger.slice(0, 60).map((l) => {
    const cls = l.type === "BUY" || l.type === "WITHDRAW" ? "badge-red" : l.type === "SELL" || l.type === "DIVIDEND" || l.type === "DEPOSIT" ? "badge-green" : "badge-blue";
    return `<tr>
      <td class="text-muted">${esc(l.time)}</td>
      <td><span class="badge ${cls}">${l.type}</span></td>
      <td>${esc(l.desc)}</td>
      <td class="text-right tabular-nums">${l.qty || "—"}</td>
      <td class="text-right tabular-nums">${l.price ? fmtMoney(l.price) : "—"}</td>
      <td class="text-right tabular-nums">${l.charges ? fmtMoney(l.charges) : "—"}</td>
      <td class="text-right tabular-nums"><strong>${fmtMoney(l.amount)}</strong></td>
    </tr>`;
  }).join("");
}

function exportCsv() {
  const rows = [["Section", "Date/Ticker", "Type/Name", "Qty", "Price/AvgCost", "Charges", "Total/MarketValue"]];
  Object.entries(state.holdings).forEach(([t, p]) => {
    const s = getStock(t);
    rows.push(["HOLDING", t, s.name, p.qty, p.avgPrice.toFixed(2), 0, (p.qty * s.price).toFixed(2)]);
  });
  state.ledger.forEach((l) => {
    rows.push(["LEDGER", l.time, l.type + " - " + l.desc.replace(/,/g, " "), l.qty, l.price.toFixed(2), l.charges.toFixed(2), l.amount.toFixed(2)]);
  });
  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `Investify_Statement_${currentUser.username}.csv`;
  a.click();
  toast("CSV portfolio statement downloaded!");
}

/* -------------------------------------------------------------------------
   12. RISK & ANALYTICS LAB
   ------------------------------------------------------------------------- */
function renderAnalytics() {
  const m = calcMetrics();
  const h = calcHealthScore();
  const ring = document.getElementById("analyticsHealthRing");
  const col = h.score >= 70 ? "#059669" : h.score >= 45 ? "#d97706" : "#dc2626";
  ring.style.background = `conic-gradient(${col} ${h.score * 3.6}deg, #e2e8f0 0deg)`;
  ring.innerHTML = `<strong>${h.score}</strong>`;

  document.getElementById("analyticsHealthTitle").textContent = `${h.grade} (${h.score} / 100)`;
  document.getElementById("analyticsHealthDesc").textContent = "Computed dynamically from sector diversification, single-sector concentration limits, and cash reserve discipline.";
  document.getElementById("metricDivScore").textContent = `${h.divScore} / 40`;
  document.getElementById("metricConcScore").textContent = `${h.concScore} / 30`;
  document.getElementById("metricCashScore").textContent = `${h.cashScore} / 30`;
  document.getElementById("metricBeta").textContent = m.portfolioBeta.toFixed(2);

  document.getElementById("riskInsightsList").innerHTML = h.insights.map((ins) => `<div class="insight-item ${ins.cls}">${esc(ins.text)}</div>`).join("");

  document.getElementById("perfBreakdownList").innerHTML = `
    <li><span>Net Capital Deposited</span><strong class="tabular-nums">${fmtMoney(state.netDeposited)}</strong></li>
    <li><span>Current Cash Balance</span><strong class="tabular-nums">${fmtMoney(state.cashBalance)}</strong></li>
    <li><span>Equity Market Value</span><strong class="tabular-nums">${fmtMoney(m.marketValue)}</strong></li>
    <li><span>Unrealized P&amp;L</span><strong class="tabular-nums ${m.unrealizedPL >= 0 ? "text-green" : "text-red"}">${fmtSignedMoney(m.unrealizedPL)}</strong></li>
    <li><span>Realized P&amp;L + Dividends</span><strong class="tabular-nums ${state.realizedPL >= 0 ? "text-green" : "text-red"}">${fmtSignedMoney(state.realizedPL)}</strong></li>
    <li><span>Total Net Worth</span><strong class="tabular-nums">${fmtMoney(m.netWorth)}</strong></li>
    <li><span>Overall Return (%)</span><strong class="tabular-nums ${m.totalReturnPct >= 0 ? "text-green" : "text-red"}">${fmtPct(m.totalReturnPct)}</strong></li>
  `;

  const expWrap = document.getElementById("sectorExposureBars");
  const secEntries = Object.entries(m.sectors).sort((a, b) => b[1] - a[1]);
  expWrap.innerHTML = secEntries.length
    ? secEntries.map(([sec, val]) => {
        const pct = (val / Math.max(m.marketValue, 1)) * 100;
        return `<div class="exp-row">
          <div class="exp-head"><span>${esc(sec)}</span><span class="tabular-nums">${fmtMoney(val)} (${pct.toFixed(1)}%)</span></div>
          <div class="exp-track"><div class="exp-fill" style="width:${pct.toFixed(1)}%;background:${SECTOR_COLORS[sec] || "#059669"}"></div></div>
        </div>`;
      }).join("")
    : `<p class="card-sub">Buy stocks in the Trading Desk to see sector exposure bars.</p>`;
}

/* -------------------------------------------------------------------------
   13. CUSTOM VIRTUAL CAPITAL & GOALS PLANNER
   ------------------------------------------------------------------------- */
function applyWalletChange(action, rawAmount) {
  const amtInr = rawAmount / getFx();
  if (!Number.isFinite(amtInr) || amtInr <= 0) return { ok: false, msg: "Please enter a valid positive amount." };
  if (action === "DEPOSIT") {
    state.cashBalance = Number((state.cashBalance + amtInr).toFixed(2));
    state.netDeposited = Number((state.netDeposited + amtInr).toFixed(2));
    state.ledger.unshift({ id: `W-${Date.now()}`, time: nowTimeLabel(), type: "DEPOSIT", desc: "Custom Virtual Cash Deposit", qty: 0, price: 0, charges: 0, amount: amtInr });
  } else if (action === "WITHDRAW") {
    if (amtInr > state.cashBalance) return { ok: false, msg: "Cannot withdraw more than available cash balance." };
    state.cashBalance = Number((state.cashBalance - amtInr).toFixed(2));
    state.netDeposited = Math.max(0, Number((state.netDeposited - amtInr).toFixed(2)));
    state.ledger.unshift({ id: `W-${Date.now()}`, time: nowTimeLabel(), type: "WITHDRAW", desc: "Virtual Cash Withdrawal", qty: 0, price: 0, charges: 0, amount: amtInr });
  } else {
    const delta = amtInr - state.cashBalance;
    state.cashBalance = Number(amtInr.toFixed(2));
    state.netDeposited = Math.max(0, Number((state.netDeposited + delta).toFixed(2)));
    state.ledger.unshift({ id: `W-${Date.now()}`, time: nowTimeLabel(), type: "SET_BALANCE", desc: "Cash Balance Manually Set", qty: 0, price: 0, charges: 0, amount: amtInr });
  }
  saveState();
  renderAll();
  return { ok: true, msg: `Cash balance updated to ${fmtMoney(state.cashBalance)}.` };
}

function renderGoals() {
  const m = calcMetrics();
  document.getElementById("walletCashDisplay").textContent = fmtMoney(state.cashBalance);
  document.getElementById("walletDepositedDisplay").textContent = fmtMoney(state.netDeposited);
  document.getElementById("modalWalletCurrent").textContent = fmtMoney(state.cashBalance);

  document.getElementById("goalsGrid").innerHTML = state.goals.map((g) => {
    const pct = Math.min(100, (m.netWorth / Math.max(g.target, 1)) * 100);
    const shortfall = Math.max(0, g.target - m.netWorth);
    const r = 0.12 / 12, n = g.years * 12;
    const reqSip = shortfall > 0 ? shortfall * (r / (Math.pow(1 + r, n) - 1)) : 0;
    return `<article class="goal-card">
      <div class="goal-top"><h4>${esc(g.name)}</h4><button type="button" class="goal-delete" data-del-goal="${g.id}">Remove</button></div>
      <p class="card-sub">Target: <strong class="tabular-nums">${fmtMoney(g.target, 0)}</strong> in ${g.years} yr(s)</p>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct.toFixed(1)}%"></div></div>
      <div class="progress-row"><span>${pct.toFixed(1)}% funded</span><strong class="text-green">${pct >= 100 ? "Goal Achieved! 🎉" : `SIP ≈ ${fmtMoney(reqSip, 0)}/mo`}</strong></div>
    </article>`;
  }).join("");

  document.querySelectorAll("[data-del-goal]").forEach((b) => {
    b.addEventListener("click", () => {
      state.goals = state.goals.filter((x) => x.id !== b.dataset.delGoal);
      saveState();
      renderGoals();
    });
  });
}

/* -------------------------------------------------------------------------
   14. INVESTIFY MULTIMEDIA ACADEMY
       (Video Studio + Modules + 3D Flashcards + Mastery Exam + Case Studies)
   ------------------------------------------------------------------------- */
const VIDEO_LESSONS = [
  {
    id: "vid-compounding",
    title: "The Magic of Compound Interest",
    category: "Core Finance",
    source: "Investify Studio • Khan Academy",
    duration: "0:24 Sim • 6:40 YouTube",
    accent: "#10b981",
    ytUrl: "https://www.youtube.com/watch?v=Rm6UdfRs3gw",
    ytLabel: "Watch Khan Academy on YouTube ↗",
    summary: "See visually why starting 10 years earlier beats investing double the cash later.",
    thumbType: "curve",
    scenes: [
      { title: "Simple vs. Compound Growth", bullets: ["Simple interest earns ONLY on your original deposit.", "Compound interest earns returns on your past returns too.", "Over 10–30 years, the curve bends steeply upward."], caption: "Compound interest turns steady monthly savings into exponential wealth over time.", visual: "curve" },
      { title: "The Snowball Effect", bullets: ["Year 1: Small gain on principal.", "Year 10: Gains begin matching your yearly deposits.", "Year 20+: Past earnings generate most of the new wealth."], caption: "Like a snowball rolling downhill, each year adds a bigger layer than the year before.", visual: "bars" },
      { title: "Start Early Advantage", bullets: ["₹5,000/mo from age 22 at 12% → ₹3.5 Cr+ by 55.", "Same amount from age 32 → roughly ₹1.05 Cr.", "One 10-year delay costs over ₹2.4 Cr!"], caption: "Time in the market is the most powerful multiplier available to students.", visual: "curve" },
      { title: "Rule of 72 Takeaway", bullets: ["Divide 72 by annual return (%) to estimate doubling time.", "At 12% return: 72 ÷ 12 = 6 years to double.", "At 6% FD: 72 ÷ 6 = 12 years to double."], caption: "Key takeaway: automate a realistic SIP early and stay patient through market cycles.", visual: "shield" }
    ]
  },
  {
    id: "vid-rule72",
    title: "Rule of 72 & Doubling Your Money",
    category: "Math Shortcuts",
    source: "Investify Studio • Khan Academy",
    duration: "0:24 Sim • 4:15 YouTube",
    accent: "#2563eb",
    ytUrl: "https://www.youtube.com/watch?v=P_7Z5H1e8yk",
    ytLabel: "Watch Rule of 72 Video ↗",
    summary: "Master the famous mental-math formula bankers use to estimate doubling periods.",
    thumbType: "bars",
    scenes: [
      { title: "What is the Rule of 72?", bullets: ["Quick formula: Years to Double ≈ 72 ÷ Annual Rate (%).", "Works accurately for rates between 6% and 12%.", "Used by financial planners to compare options fast."], caption: "Instead of complex logarithms, divide 72 by your expected annual interest rate.", visual: "bars" },
      { title: "Compare Common Assets", bullets: ["Savings Account (3%): ~24 years to double.", "Bank Fixed Deposit (6%): ~12 years to double.", "Equity Index (12%): ~6 years to double."], caption: "Small differences in annual return dramatically shorten how fast your wealth doubles.", visual: "curve" },
      { title: "Inflation Works Against You!", bullets: ["At 6% inflation, prices double every 12 years.", "Your purchasing power shrinks if savings earn < inflation.", "Always measure 'Real Return = Nominal − Inflation'."], caption: "Rule of 72 also reveals how quickly inflation cuts your money's buying power in half.", visual: "pie" },
      { title: "Exam Tip for BBA", bullets: ["Double-check exact compounding with our Calculators tab.", "Remember: higher returns always involve higher risk.", "Balance safety and growth with your time horizon."], caption: "Head to the Calculators tab right after this video to test your own numbers.", visual: "shield" }
    ]
  },
  {
    id: "vid-stockbasics",
    title: "How the Stock Market Actually Works",
    category: "Stock Market",
    source: "Investify Studio • Zerodha Varsity",
    duration: "0:24 Sim • Varsity Playlist",
    accent: "#0d9488",
    ytUrl: "https://www.youtube.com/@varsitybyzerodha",
    ytLabel: "Open Zerodha Varsity Channel ↗",
    summary: "Understand NSE/NASDAQ, IPOs, shareholders, market cap, and why prices move every second.",
    thumbType: "candles",
    scenes: [
      { title: "Why Companies Sell Shares", bullets: ["Businesses raise money to build factories, tech, or stores.", "In return, investors receive partial ownership (shares).", "IPO = Initial Public Offering (first time sold publicly)."], caption: "Buying a share of TCS or Apple makes you a fractional part-owner of that business.", visual: "candles" },
      { title: "Primary vs. Secondary Market", bullets: ["Primary Market: Company sells shares directly (IPO).", "Secondary Market: Investors trade with each other (NSE/NASDAQ).", "Price reflects supply, demand, and future profit expectations."], caption: "Stock exchanges act like regulated digital supermarkets connecting buyers and sellers.", visual: "bars" },
      { title: "Market vs. Limit Orders", bullets: ["Market Order: Executes immediately at current price.", "Limit Order: Executes ONLY at your target price or better.", "Try both inside the Investify Trading Desk!"], caption: "Professional traders use Limit Orders to control exactly what price they pay.", visual: "curve" },
      { title: "Long-Term Wealth Mindset", bullets: ["Short-term prices move on news and emotions.", "Long-term prices follow company earnings growth.", "Track indices like NIFTY 50, SENSEX, and NASDAQ 100."], caption: "Successful investing rewards business analysis, patience, and discipline.", visual: "shield" }
    ]
  },
  {
    id: "vid-pe",
    title: "Fundamental Analysis & P/E Ratio",
    category: "Valuation",
    source: "Investify Studio • Zerodha Varsity",
    duration: "0:24 Sim • Varsity Guide",
    accent: "#6366f1",
    ytUrl: "https://zerodha.com/varsity/",
    ytLabel: "Read Zerodha Varsity Module ↗",
    summary: "Decode P/E ratio, EPS, ROE, and Debt-to-Equity to judge if a stock looks pricey or fair.",
    thumbType: "pie",
    scenes: [
      { title: "Earnings Per Share (EPS)", bullets: ["EPS = Net Profit ÷ Total Outstanding Shares.", "Higher growing EPS signals stronger profitability.", "Always review 3–5 years of EPS trend, not just one quarter."], caption: "Before asking what a stock costs, ask how much profit each single share earns.", visual: "bars" },
      { title: "Decoding the P/E Ratio", bullets: ["P/E = Share Price ÷ EPS.", "P/E of 20 means paying ₹20 for every ₹1 of annual profit.", "Compare P/E against peers in the SAME sector."], caption: "A high P/E isn't automatically bad—fast-growing tech firms often command higher multiples.", visual: "pie" },
      { title: "ROE & Debt-to-Equity", bullets: ["ROE > 15% generally reflects strong capital efficiency.", "Low Debt/Equity (< 0.5) reduces risk in downturns.", "Check both metrics inside Investify's Compare Tool!"], caption: "Pair valuation (P/E) with quality (ROE and low debt) for smarter stock selection.", visual: "candles" },
      { title: "Analyst Check-List", bullets: ["1. Does the company grow revenue steadily?", "2. Is its debt manageable?", "3. Is P/E reasonable versus its industry average?"], caption: "Never buy solely because a stock's share price looks 'cheap'—always check earnings.", visual: "shield" }
    ]
  },
  {
    id: "vid-diversify",
    title: "Diversification & Portfolio Risk",
    category: "Risk Management",
    source: "Investify Studio • Khan Academy",
    duration: "0:24 Sim • 5:50 YouTube",
    accent: "#f59e0b",
    ytUrl: "https://www.youtube.com/watch?v=9V55z9w8U3g",
    ytLabel: "Watch Finance Series on YouTube ↗",
    summary: "Learn how combining IT, Banking, Healthcare, and FMCG protects portfolios from sector crashes.",
    thumbType: "shield",
    scenes: [
      { title: "Concentration Risk Trap", bullets: ["Putting 100% into one company creates massive downside.", "A single bad earnings report can wipe out 30%+ value.", "Even famous giants experience multi-year drawdowns."], caption: "Diversification is often called the only free lunch in modern portfolio theory.", visual: "pie" },
      { title: "Mix Sectors & Betas", bullets: ["Growth sectors: IT, EV, Semiconductors (higher Beta).", "Defensive sectors: FMCG, Healthcare (lower Beta).", "Banking & Energy add balanced economic exposure."], caption: "When one industry dips, defensive sectors help stabilize your overall net worth.", visual: "bars" },
      { title: "Cash Cushion Strategy", bullets: ["Hold 10–25% virtual cash inside your portfolio.", "Cash reduces volatility and funds bargain buying dips.", "Check your live Health Score in Risk & Analytics Lab."], caption: "The Investify Health Score rewards diversification, safety, and cash discipline.", visual: "shield" },
      { title: "Portfolio Rebalancing", bullets: ["Review sector weights every 6 to 12 months.", "Trim overweight winners; top up lagging quality holdings.", "Stay aligned with your financial goal timeline."], caption: "Rebalancing automatically enforces the habit of buying low and trimming high.", visual: "curve" }
    ]
  },
  {
    id: "vid-scams",
    title: "Behavioral Traps & Scam Protection",
    category: "Safe Investing",
    source: "Investify Studio • Student Safety",
    duration: "0:24 Sim • Varsity Safety",
    accent: "#ef4444",
    ytUrl: "https://www.youtube.com/@varsitybyzerodha",
    ytLabel: "Explore Investor Education ↗",
    summary: "Spot guaranteed-return scams, pump-and-dump WhatsApp tips, FOMO, and panic selling.",
    thumbType: "shield",
    scenes: [
      { title: "Emotional Trading Cycle", bullets: ["Euphoria causes beginners to buy at peak prices (FOMO).", "Fear drives panic selling right near market bottoms.", "A written plan beats reacting to daily headlines."], caption: "Your biggest opponent in investing is often your own emotional reaction to red days.", visual: "candles" },
      { title: "Red Flags of Stock Scams", bullets: ["'Guaranteed 30% monthly return, zero risk!'", "Pressure to join VIP Telegram/WhatsApp tip groups.", "Unregulated apps promising instant doubling."], caption: "Legitimate regulated equity investing ALWAYS involves market risk—no guarantees exist.", visual: "shield" },
      { title: "Pump & Dump Explained", bullets: ["Scammers quietly buy an obscure penny stock.", "They blast viral hype messages to attract beginners.", "Then they sell everything, crashing the price."], caption: "Always verify fundamentals and only use regulated brokers in real life.", visual: "bars" },
      { title: "Smart Student Checklist", bullets: ["Build emergency fund before investing real cash.", "Verify advisor credentials with regulators (SEBI/SEC).", "Practice risk-free inside Investify first!"], caption: "Education is your strongest shield against misinformation and financial loss.", visual: "pie" }
    ]
  }
];

const FLASHCARDS = [
  { id: "fc1", cat: "Core Finance", term: "Compound Interest", def: "Interest calculated on both the initial principal and the accumulated interest from previous periods.", ex: "A = P × (1 + r/n)^(nt)" },
  { id: "fc2", cat: "Shortcut", term: "Rule of 72", def: "A quick mental-math formula to estimate how many years an investment takes to double at a fixed annual return.", ex: "Years ≈ 72 ÷ Annual Return (%)" },
  { id: "fc3", cat: "Valuation", term: "P/E Ratio", def: "Price-to-Earnings ratio measures how much investors pay for every ₹1 (or $1) of a company's annual profit.", ex: "P/E = Share Price ÷ EPS" },
  { id: "fc4", cat: "Profitability", term: "EPS", def: "Earnings Per Share indicates the net profit allocated to each outstanding share of common stock.", ex: "EPS = Net Income ÷ Total Shares" },
  { id: "fc5", cat: "Efficiency", term: "ROE (%)", def: "Return on Equity measures how efficiently a company generates profits from shareholders' invested equity.", ex: "ROE = (Net Income ÷ Equity) × 100" },
  { id: "fc6", cat: "Risk", term: "Beta (β)", def: "Measures a stock's price volatility relative to the overall market. Beta > 1 means more volatile than the index.", ex: "Market Benchmark β = 1.00" },
  { id: "fc7", cat: "Size", term: "Market Cap", def: "Total market value of a company's outstanding equity shares, grouping stocks into Large, Mid, or Small cap.", ex: "Market Cap = Price × Total Shares" },
  { id: "fc8", cat: "Income", term: "Dividend Yield", def: "Annual cash dividend distributed per share expressed as a percentage of the current share price.", ex: "Yield = (Annual Dividend ÷ Price) × 100" },
  { id: "fc9", cat: "Risk", term: "Diversification", def: "Spreading capital across multiple unrelated sectors and assets so one downturn does not derail the whole portfolio.", ex: "IT + Banking + Healthcare + FMCG" },
  { id: "fc10", cat: "Economics", term: "Inflation", def: "The steady rise in general prices over time, which reduces the real purchasing power of idle cash.", ex: "Real Return ≈ Nominal − Inflation" },
  { id: "fc11", cat: "Trading", term: "Limit Order", def: "An order to buy or sell a stock strictly at a specified target price or better—never worse.", ex: "Buy TCS only if price ≤ ₹4,000" },
  { id: "fc12", cat: "Taxation", term: "STCG vs. LTCG", def: "Short-Term vs. Long-Term Capital Gains classify realized profits based on how long you held the investment.", ex: "Realized only when you SELL" }
];

const EXAM_QUESTIONS = [
  { q: "1. What does the Rule of 72 estimate at an 8% annual return?", opts: ["6 years to double", "9 years to double", "12 years to double"], ans: 1, exp: "72 ÷ 8 = 9 years approximately." },
  { q: "2. A share trades at ₹600 and its EPS is ₹30. What is its P/E ratio?", opts: ["15", "20", "30"], ans: 1, exp: "P/E = Price ÷ EPS = 600 ÷ 30 = 20." },
  { q: "3. Which sector typically has a LOWER Beta (defensive behavior)?", opts: ["Healthcare / FMCG", "Electric Vehicle Startups", "AI Semiconductors"], ans: 0, exp: "People buy medicines and essentials regardless of economic cycles." },
  { q: "4. When does a stock profit become a 'Realized Gain'?", opts: ["When the ticker turns green", "When you sell the shares", "When you add it to your watchlist"], ans: 1, exp: "Paper gains are unrealized until actually sold." },
  { q: "5. Which order guarantees you won't pay MORE than your chosen buy price?", opts: ["Market Order", "Limit Order", "No order type"], ans: 1, exp: "Limit Buy executes only at your target price or lower." },
  { q: "6. If a portfolio puts 90% into one company, what risk is elevated?", opts: ["Inflation risk only", "Concentration risk", "Zero risk"], ans: 1, exp: "Heavy exposure to a single stock exposes you to severe company-specific drops." },
  { q: "7. What is the main purpose of an Emergency Fund?", opts: ["Day trading penny stocks", "Covering urgent expenses without selling long-term assets", "Paying extra taxes"], ans: 1, exp: "3–6 months of liquid savings shields investments during emergencies." },
  { q: "8. Nominal return is 10% and inflation is 6%. Rough real return is:", opts: ["16%", "4%", "10%"], ans: 1, exp: "Real Return ≈ Nominal Return (10%) − Inflation (6%) = 4%." },
  { q: "9. Which statement is a strong warning sign of an investment scam?", opts: ["Returns fluctuate with market risk", "Guaranteed 40% monthly profit with zero risk", "Reading annual reports before buying"], ans: 1, exp: "No regulated equity investment can guarantee high risk-free returns." },
  { q: "10. What does ROE (Return on Equity) measure?", opts: ["Number of employees", "How efficiently equity generates net profit", "Brokerage commission rate"], ans: 1, exp: "ROE = (Net Income ÷ Shareholders' Equity) × 100." }
];

const CASE_STUDIES = [
  {
    id: "case-early",
    tag: "Compounding Case",
    title: "Case 1: Rohan (Age 22) vs. Arjun (Age 32)",
    scenario: "Both invest ₹5,000/month into diversified index equities earning an illustrative 12% p.a. until age 55.",
    metrics: ["Rohan invests 33 yrs (Total: ₹19.8L) → ≈ ₹2.57 Cr", "Arjun invests 23 yrs (Total: ₹13.8L) → ≈ ₹74.4L", "Extra delay cost: ₹1.8+ Crore lost!"],
    question: "What is the key strategic lesson for BBA students?",
    options: [
      { label: "Starting early with smaller amounts beats waiting to invest more later.", ok: true, msg: "Spot on! Time amplifies compounding far more powerfully than sheer deposit size." },
      { label: "Wait until age 35 when salary is higher to start investing.", ok: false, msg: "Waiting costs your most productive compounding decade." }
    ]
  },
  {
    id: "case-crash",
    tag: "Risk Management Case",
    title: "Case 2: Surviving a 30% Sector Downturn",
    scenario: "Investor A puts 100% into one high-beta EV stock. Investor B splits 25% each across IT, Banking, Healthcare, and FMCG.",
    metrics: ["High-beta EV drops −38% in a downturn", "Diversified mix drops only −11% and rebounds faster", "Investor B holds 15% cash reserve for dips"],
    question: "Which decision best protects long-term compounding?",
    options: [
      { label: "Panic-sell everything during the downturn and hold cash forever.", ok: false, msg: "Panic selling locks in permanent losses and misses the recovery." },
      { label: "Maintain diversification and use reserve cash selectively on quality stocks.", ok: true, msg: "Correct! Diversification limits drawdowns and turns volatility into opportunity." }
    ]
  },
  {
    id: "case-scam",
    tag: "Ethics & Fraud Case",
    title: "Case 3: Viral 'VIP Stock Tip' Group",
    scenario: "An anonymous Telegram group promises '50% guaranteed return in 15 days' on an unknown ₹12 penny stock with no profits.",
    metrics: ["Company EPS: −₹2.10 (loss-making)", "Volume suddenly spikes 40× after viral messages", "Admins urge members to 'buy immediately before 3 PM'"],
    question: "How should an educated investor respond?",
    options: [
      { label: "Avoid completely — classic Pump-and-Dump scam pattern.", ok: true, msg: "Correct! Unsolicited guaranteed tips on loss-making stocks are textbook fraud." },
      { label: "Invest a small amount quickly to catch the hype.", ok: false, msg: "Even small bets fund scammers and typically crash when insiders dump shares." }
    ]
  }
];

let fcIndex = 0;
let fcOrder = FLASHCARDS.map((_, i) => i);
let examState = { idx: 0, answers: [], finished: false };
let vidState = { id: null, sceneIdx: 0, playing: false, timer: null, speed: 1, voice: false };

function ensureAcademyArrays() {
  if (!Array.isArray(state.watchedVideos)) state.watchedVideos = [];
  if (!Array.isArray(state.masteredCards)) state.masteredCards = [];
  if (!Array.isArray(state.solvedCases)) state.solvedCases = [];
}

function getAcademyXP() {
  ensureAcademyArrays();
  let xp = state.completedModules.length * 40
    + state.watchedVideos.length * 50
    + state.masteredCards.length * 15
    + state.solvedCases.length * 40
    + (state.bestExamScore >= 6 ? 100 : 0);
  return xp;
}

function getRankFromXP(xp) {
  if (xp >= 700) return "Investify Pro 👑";
  if (xp >= 450) return "Portfolio Strategist";
  if (xp >= 220) return "Market Analyst";
  return "Novice Investor";
}

function buildThumbGraphic(type, accent = "#10b981") {
  if (type === "curve") {
    return `<svg class="thumb-art" viewBox="0 0 320 180"><rect width="320" height="180" fill="#07162c"/><g opacity="0.18" stroke="#94a3b8" stroke-dasharray="4 4"><line x1="30" y1="40" x2="290" y2="40"/><line x1="30" y1="90" x2="290" y2="90"/><line x1="30" y1="140" x2="290" y2="140"/></g><path d="M35 145 Q130 138, 195 96 T285 32" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/><path d="M35 145 Q130 138, 195 96 T285 32 L285 150 L35 150 Z" fill="${accent}" opacity="0.18"/><circle cx="285" cy="32" r="7" fill="#fff" stroke="${accent}" stroke-width="3"/></svg>`;
  }
  if (type === "bars") {
    return `<svg class="thumb-art" viewBox="0 0 320 180"><rect width="320" height="180" fill="#081a33"/><rect x="48" y="108" width="32" height="44" rx="5" fill="#1d4ed8"/><rect x="98" y="88" width="32" height="64" rx="5" fill="#2563eb"/><rect x="148" y="68" width="32" height="84" rx="5" fill="#10b981"/><rect x="198" y="46" width="32" height="106" rx="5" fill="${accent}"/><rect x="248" y="28" width="32" height="124" rx="5" fill="#34d399"/></svg>`;
  }
  if (type === "candles") {
    return `<svg class="thumb-art" viewBox="0 0 320 180"><rect width="320" height="180" fill="#07162c"/><g stroke-width="3"><line x1="60" y1="70" x2="60" y2="135" stroke="#10b981"/><rect x="51" y="85" width="18" height="36" fill="#10b981" rx="2"/><line x1="110" y1="55" x2="110" y2="120" stroke="#ef4444"/><rect x="101" y="68" width="18" height="30" fill="#ef4444" rx="2"/><line x1="160" y1="52" x2="160" y2="112" stroke="#10b981"/><rect x="151" y="62" width="18" height="34" fill="#10b981" rx="2"/><line x1="210" y1="38" x2="210" y2="95" stroke="#10b981"/><rect x="201" y="48" width="18" height="32" fill="#10b981" rx="2"/><line x1="260" y1="28" x2="260" y2="80" stroke="#34d399"/><rect x="251" y="38" width="18" height="28" fill="#34d399" rx="2"/></g></svg>`;
  }
  if (type === "pie") {
    return `<svg class="thumb-art" viewBox="0 0 320 180"><rect width="320" height="180" fill="#07162c"/><circle cx="160" cy="90" r="56" fill="none" stroke="#1e3a5f" stroke-width="24"/><circle cx="160" cy="90" r="56" fill="none" stroke="${accent}" stroke-width="24" stroke-dasharray="155 200" transform="rotate(-90 160 90)"/><circle cx="160" cy="90" r="56" fill="none" stroke="#3b82f6" stroke-width="24" stroke-dasharray="95 260" stroke-dashoffset="-155" transform="rotate(-90 160 90)"/><circle cx="160" cy="90" r="56" fill="none" stroke="#f59e0b" stroke-width="24" stroke-dasharray="60 295" stroke-dashoffset="-250" transform="rotate(-90 160 90)"/></svg>`;
  }
  return `<svg class="thumb-art" viewBox="0 0 320 180"><rect width="320" height="180" fill="#07162c"/><path d="M160 26 L220 48 V92 C220 126 194 148 160 158 C126 148 100 126 100 92 V48 Z" fill="rgba(16,185,129,0.2)" stroke="${accent}" stroke-width="4"/><path d="M138 92 L154 108 L186 74" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function renderAcademy() {
  ensureAcademyArrays();
  const done = state.completedModules.length;
  const pct = Math.round((done / MODULES.length) * 100);
  const xp = getAcademyXP();

  document.getElementById("sideProgressBadge").textContent = `${done}/${MODULES.length}`;
  document.getElementById("academyProgressText").textContent = `${done} / ${MODULES.length} Modules Completed`;
  document.getElementById("academyProgressPct").textContent = `${pct}%`;
  document.getElementById("academyProgressFill").style.width = `${pct}%`;
  document.getElementById("academyXpPill").textContent = `${xp} XP`;
  document.getElementById("academyRankPill").textContent = getRankFromXP(xp);
  document.getElementById("academyVideosCount").textContent = `${state.watchedVideos.length}/${VIDEO_LESSONS.length} Videos`;
  document.getElementById("academyCardsCount").textContent = `${state.masteredCards.length}/${FLASHCARDS.length} Cards`;

  // Video Grid
  document.getElementById("videoGrid").innerHTML = VIDEO_LESSONS.map((v) => {
    const watched = state.watchedVideos.includes(v.id);
    return `<article class="video-card ${watched ? "watched" : ""}">
      <div class="video-thumb" data-play-vid="${v.id}" role="button" tabindex="0" aria-label="Play ${esc(v.title)}">
        ${buildThumbGraphic(v.thumbType, v.accent)}
        <span class="play-overlay">▶</span>
        ${watched ? `<span class="watched-ribbon">✓ Watched</span>` : ""}
        <span class="duration-pill">${esc(v.duration)}</span>
      </div>
      <div class="video-body">
        <div class="pill-row"><span class="sector-pill">${esc(v.category)}</span><span class="badge badge-neutral">${esc(v.source)}</span></div>
        <h4>${esc(v.title)}</h4>
        <p>${esc(v.summary)}</p>
        <div class="video-actions">
          <button type="button" class="btn btn-primary btn-sm" data-play-vid="${v.id}">▶ Watch Explainer</button>
          <a href="${v.ytUrl}" target="_blank" rel="noopener noreferrer" class="link-btn">YouTube ↗</a>
        </div>
      </div>
    </article>`;
  }).join("");

  document.querySelectorAll("[data-play-vid]").forEach((el) => {
    el.addEventListener("click", () => openVideoPlayer(el.dataset.playVid));
  });

  // Modules Grid
  const list = state.activeLearnCat === "All" ? MODULES : MODULES.filter((m) => m.category === state.activeLearnCat);
  document.getElementById("modulesGrid").innerHTML = list.map((mod) => {
    const isDone = state.completedModules.includes(mod.id);
    return `<article class="module-card ${isDone ? "completed" : ""}">
      <div class="pill-row"><span class="sector-pill">${esc(mod.category)}</span><span class="badge badge-neutral">${mod.duration}</span></div>
      <h4>${esc(mod.title)}</h4>
      <p>${esc(mod.summary)}</p>
      <div class="module-footer">
        <small class="${isDone ? "text-green" : "text-muted"}"><strong>${isDone ? "✓ Completed" : "Pending (+40 XP)"}</strong></small>
        <button type="button" class="btn btn-sm ${isDone ? "btn-secondary" : "btn-primary"}" data-open-lesson="${mod.id}">${isDone ? "Review" : "Open"}</button>
      </div>
    </article>`;
  }).join("");
  document.querySelectorAll("[data-open-lesson]").forEach((b) => {
    b.addEventListener("click", () => openLesson(b.dataset.openLesson));
  });

  renderFlashcard();
  renderExam();
  renderCases();
}

/* Video Cinema Player Controls */
function stopSpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function speakText(text) {
  if (!vidState.voice || !("speechSynthesis" in window)) return;
  stopSpeech();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = vidState.speed;
  u.lang = "en-US";
  window.speechSynthesis.speak(u);
}

function renderVideoScene() {
  const vid = VIDEO_LESSONS.find((v) => v.id === vidState.id);
  if (!vid) return;
  const sc = vid.scenes[vidState.sceneIdx];
  const total = vid.scenes.length;

  document.getElementById("vidSlideBadge").textContent = `Scene ${vidState.sceneIdx + 1} / ${total}`;
  document.getElementById("vidVisual").innerHTML = `
    <div>
      <h2>${esc(sc.title)}</h2>
      <ul>${sc.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
    </div>
    <div class="video-svg-box">${buildThumbGraphic(sc.visual, vid.accent)}</div>`;
  document.getElementById("vidCaption").textContent = sc.caption;
  document.getElementById("vidProgressFill").style.width = `${((vidState.sceneIdx + 1) / total) * 100}%`;
  document.getElementById("vidTimeLabel").textContent = `0:${String(vidState.sceneIdx * 6).padStart(2, "0")} / 0:${String(total * 6).padStart(2, "0")}`;
  document.getElementById("vidPlayPauseBtn").textContent = vidState.playing ? "⏸ Pause" : "▶ Play";

  const watched = state.watchedVideos.includes(vid.id);
  const mwBtn = document.getElementById("vidMarkWatchedBtn");
  mwBtn.textContent = watched ? "Watched ✓" : "Mark Watched (+50 XP)";
  mwBtn.disabled = watched;

  if (vidState.playing) speakText(`${sc.title}. ${sc.caption}`);
}

function openVideoPlayer(id) {
  const vid = VIDEO_LESSONS.find((v) => v.id === id);
  if (!vid) return;
  clearInterval(vidState.timer);
  stopSpeech();
  vidState = { id, sceneIdx: 0, playing: true, timer: null, speed: vidState.speed || 1, voice: vidState.voice };

  document.getElementById("vidModalMeta").textContent = `${vid.category} • ${vid.source}`;
  document.getElementById("vidModalTitle").textContent = vid.title;
  const ext = document.getElementById("vidExternalLink");
  ext.href = vid.ytUrl;
  ext.textContent = vid.ytLabel;

  document.getElementById("videoModal").hidden = false;
  renderVideoScene();
  startVideoTimer();
}

function startVideoTimer() {
  clearInterval(vidState.timer);
  if (!vidState.playing) return;
  vidState.timer = setInterval(() => {
    const vid = VIDEO_LESSONS.find((v) => v.id === vidState.id);
    if (!vid) return;
    if (vidState.sceneIdx < vid.scenes.length - 1) {
      vidState.sceneIdx++;
      renderVideoScene();
    } else {
      vidState.playing = false;
      clearInterval(vidState.timer);
      if (!state.watchedVideos.includes(vid.id)) {
        state.watchedVideos.push(vid.id);
        saveState();
        renderAcademy();
        toast(`Finished "${vid.title}" — earned +50 XP!`);
      }
      renderVideoScene();
    }
  }, Math.round(6000 / vidState.speed));
}

function closeVideoPlayer() {
  clearInterval(vidState.timer);
  stopSpeech();
  vidState.playing = false;
  document.getElementById("videoModal").hidden = true;
}

/* 3D Flashcards */
function renderFlashcard() {
  const card = FLASHCARDS[fcOrder[fcIndex]];
  const mastered = state.masteredCards.includes(card.id);
  document.getElementById("flashcardCounter").textContent = `Card ${fcIndex + 1} of ${FLASHCARDS.length}`;
  document.getElementById("fcCategory").textContent = card.cat;
  document.getElementById("fcTerm").textContent = card.term;
  document.getElementById("fcDef").textContent = card.def;
  document.getElementById("fcExample").textContent = card.ex;
  const mb = document.getElementById("fcMasterBtn");
  mb.textContent = mastered ? "Mastered ✓" : "Mark Mastered (+15 XP)";
  mb.disabled = mastered;
}

/* 10-Question Mastery Exam */
function renderExam() {
  const box = document.getElementById("examContainer");
  if (examState.finished) {
    let score = 0;
    EXAM_QUESTIONS.forEach((q, i) => { if (examState.answers[i] === q.ans) score++; });
    const pct = Math.round((score / EXAM_QUESTIONS.length) * 100);
    const grade = pct >= 90 ? "A+" : pct >= 75 ? "A" : pct >= 60 ? "B" : "Needs Practice";
    if (state.bestExamScore === null || score > state.bestExamScore) {
      state.bestExamScore = score;
      saveState();
    }
    box.innerHTML = `
      <div class="exam-result-banner">
        <span class="eyebrow-light">Mastery Exam Complete</span>
        <h2>${score} / ${EXAM_QUESTIONS.length} (${pct}%)</h2>
        <p>Grade: <strong>${grade}</strong> ${score >= 6 ? "• Passed! (+100 XP unlocked)" : "• Score 6+ to earn +100 XP"}</p>
      </div>
      <div>${EXAM_QUESTIONS.map((q, i) => {
        const ok = examState.answers[i] === q.ans;
        return `<div class="exam-review-item ${ok ? "ok" : "no"}"><strong>${esc(q.q)}</strong><br>${ok ? "✓ Correct!" : `✕ Your answer: ${esc(q.opts[examState.answers[i]] || "None")} • Correct: <b>${esc(q.opts[q.ans])}</b>`} — ${esc(q.exp)}</div>`;
      }).join("")}</div>
      <button type="button" class="btn btn-primary" id="retakeExamBtn">Retake Mastery Exam</button>`;
    document.getElementById("retakeExamBtn").addEventListener("click", () => {
      examState = { idx: 0, answers: [], finished: false };
      renderExam();
    });
    return;
  }

  const q = EXAM_QUESTIONS[examState.idx];
  const selected = examState.answers[examState.idx];
  box.innerHTML = `
    <div class="exam-q-head">
      <span class="sector-pill">Question ${examState.idx + 1} of ${EXAM_QUESTIONS.length}</span>
      <span class="badge badge-neutral">Best Score: ${state.bestExamScore !== null ? `${state.bestExamScore}/10` : "Not taken"}</span>
    </div>
    <div class="progress-bar" style="margin-bottom:16px;"><div class="progress-fill" style="width:${((examState.idx + 1) / EXAM_QUESTIONS.length) * 100}%"></div></div>
    <p class="exam-question">${esc(q.q)}</p>
    <div class="exam-options">${q.opts.map((o, i) => `<button type="button" class="exam-opt ${selected === i ? "selected" : ""}" data-ex-opt="${i}">${esc(o)}</button>`).join("")}</div>
    <div class="modal-footer-inline">
      <button type="button" class="btn btn-secondary" id="exPrevBtn" ${examState.idx === 0 ? "disabled" : ""}>&larr; Previous</button>
      <button type="button" class="btn btn-primary" id="exNextBtn">${examState.idx === EXAM_QUESTIONS.length - 1 ? "Submit Exam" : "Next Question &rarr;"}</button>
    </div>`;

  box.querySelectorAll("[data-ex-opt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      examState.answers[examState.idx] = Number(btn.dataset.exOpt);
      renderExam();
    });
  });
  document.getElementById("exPrevBtn").addEventListener("click", () => {
    if (examState.idx > 0) { examState.idx--; renderExam(); }
  });
  document.getElementById("exNextBtn").addEventListener("click", () => {
    if (typeof examState.answers[examState.idx] === "undefined") {
      toast("Select an answer before continuing.", "error");
      return;
    }
    if (examState.idx < EXAM_QUESTIONS.length - 1) { examState.idx++; renderExam(); }
    else { examState.finished = true; renderAcademy(); }
  });
}

/* BBA Case Studies */
function renderCases() {
  document.getElementById("casesGrid").innerHTML = CASE_STUDIES.map((c) => {
    const solved = state.solvedCases.includes(c.id);
    return `<article class="case-card">
      <div class="pill-row"><span class="sector-pill">${esc(c.tag)}</span>${solved ? `<span class="badge badge-green">✓ Solved (+40 XP)</span>` : ""}</div>
      <h4>${esc(c.title)}</h4>
      <p>${esc(c.scenario)}</p>
      <div class="case-metrics">${c.metrics.map((m) => `<span>• ${esc(m)}</span>`).join("")}</div>
      <strong style="font-size:0.84rem;color:#0b1f3a;">${esc(c.question)}</strong>
      <div class="case-decision">${c.options.map((o, idx) => `<button type="button" class="quiz-option" data-case-id="${c.id}" data-case-opt="${idx}">${esc(o.label)}</button>`).join("")}</div>
      <div id="caseFb-${c.id}"></div>
    </article>`;
  }).join("");

  document.querySelectorAll("[data-case-opt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = CASE_STUDIES.find((x) => x.id === btn.dataset.caseId);
      const opt = c.options[Number(btn.dataset.caseOpt)];
      const fb = document.getElementById(`caseFb-${c.id}`);
      fb.innerHTML = `<div class="case-feedback ${opt.ok ? "good" : "bad"}">${esc(opt.msg)}</div>`;
      if (opt.ok && !state.solvedCases.includes(c.id)) {
        state.solvedCases.push(c.id);
        saveState();
        document.getElementById("academyXpPill").textContent = `${getAcademyXP()} XP`;
        document.getElementById("academyRankPill").textContent = getRankFromXP(getAcademyXP());
        toast(`Case Study solved! Earned +40 XP.`);
      }
    });
  });
}

function openLesson(id) {
  const mod = MODULES.find((m) => m.id === id);
  if (!mod) return;
  currentLessonId = id;
  document.getElementById("lessonCategory").textContent = `${mod.category} • ${mod.duration}`;
  document.getElementById("lessonTitle").textContent = mod.title;
  const done = state.completedModules.includes(id);
  const cBtn = document.getElementById("lessonCompleteBtn");
  cBtn.textContent = done ? "Completed ✓" : "Mark Module Complete";
  cBtn.disabled = done;

  const body = document.getElementById("lessonBody");
  body.innerHTML = `<p>${esc(mod.summary)}</p>
    <ul class="lesson-list">${mod.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    <div class="quiz-box">
      <strong>Quick Quiz: ${esc(mod.quiz.q)}</strong>
      <div class="quiz-options">${mod.quiz.opts.map((o, i) => `<button type="button" class="quiz-option" data-qi="${i}">${esc(o)}</button>`).join("")}</div>
      <p id="quizMsg" style="margin-top:8px;font-size:0.82rem;font-weight:700;"></p>
    </div>`;

  body.querySelectorAll(".quiz-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      body.querySelectorAll(".quiz-option").forEach((x) => x.classList.remove("correct", "wrong"));
      const ok = Number(opt.dataset.qi) === mod.quiz.ans;
      opt.classList.add(ok ? "correct" : "wrong");
      const msg = document.getElementById("quizMsg");
      msg.textContent = ok ? "Correct! Great financial intuition." : "Incorrect — review the key points and try again.";
      msg.style.color = ok ? "#047857" : "#dc2626";
    });
  });

  document.getElementById("lessonModal").hidden = false;
}

/* -------------------------------------------------------------------------
   15. THREE FINANCIAL CALCULATORS (SIP, LUMP SUM+INFLATION, EMI)
   ------------------------------------------------------------------------- */
function updateCalculators() {
  // SIP
  const sm = Math.max(100, Number(document.getElementById("sipMonthly").value) || 0);
  const sr = Math.max(0.1, Number(document.getElementById("sipRate").value) || 1) / 12 / 100;
  const sn = Math.max(1, Number(document.getElementById("sipYears").value) || 1) * 12;
  const sipInv = sm * sn;
  const sipFV = sm * ((Math.pow(1 + sr, sn) - 1) / sr) * (1 + sr);
  const sipGain = Math.max(0, sipFV - sipInv);
  const sipInvPct = Math.round((sipInv / Math.max(sipFV, 1)) * 100);
  document.getElementById("sipResultBox").innerHTML = `
    <div class="calc-stat-grid">
      <div class="calc-stat"><span>Total Invested</span><strong class="tabular-nums">${fmtMoney(sipInv, 0)}</strong></div>
      <div class="calc-stat"><span>Wealth Gained</span><strong class="tabular-nums text-green">${fmtMoney(sipGain, 0)}</strong></div>
      <div class="calc-stat highlight"><span>Projected Corpus</span><strong class="tabular-nums">${fmtMoney(sipFV, 0)}</strong></div>
    </div>
    <div class="split-bar"><div class="split-navy" style="width:${sipInvPct}%"></div><div class="split-green" style="width:${100 - sipInvPct}%"></div></div>
    <p class="card-sub">Navy = Principal (${sipInvPct}%) &bull; Green = Compounding Gain (${100 - sipInvPct}%)</p>`;

  // Lump Sum + Inflation
  const lp = Math.max(100, Number(document.getElementById("lsPrincipal").value) || 0);
  const lr = Math.max(0, Number(document.getElementById("lsRate").value) || 0) / 100;
  const li = Math.max(0, Number(document.getElementById("lsInflation").value) || 0) / 100;
  const ly = Math.max(1, Number(document.getElementById("lsYears").value) || 1);
  const nom = lp * Math.pow(1 + lr, ly);
  const realVal = nom / Math.pow(1 + li, ly);
  document.getElementById("lsResultBox").innerHTML = `
    <div class="calc-stat-grid">
      <div class="calc-stat"><span>Nominal Value</span><strong class="tabular-nums">${fmtMoney(nom, 0)}</strong></div>
      <div class="calc-stat"><span>Inflation Impact</span><strong class="tabular-nums text-red">-${fmtMoney(Math.max(0, nom - realVal), 0)}</strong></div>
      <div class="calc-stat highlight"><span>Real Value (Today's Purchasing Power)</span><strong class="tabular-nums text-green">${fmtMoney(realVal, 0)}</strong></div>
    </div>
    <p class="card-sub">Real annual return rate ≈ ${(((1 + lr) / (1 + li) - 1) * 100).toFixed(2)}% after ${(li * 100).toFixed(1)}% inflation.</p>`;

  // EMI
  const ep = Math.max(1000, Number(document.getElementById("emiPrincipal").value) || 0);
  const er = Math.max(0.1, Number(document.getElementById("emiRate").value) || 1) / 12 / 100;
  const en = Math.max(1, Number(document.getElementById("emiYears").value) || 1) * 12;
  const emi = ep * er * Math.pow(1 + er, en) / (Math.pow(1 + er, en) - 1);
  const totalPay = emi * en;
  const totInt = totalPay - ep;
  const prPct = Math.round((ep / Math.max(totalPay, 1)) * 100);
  document.getElementById("emiResultBox").innerHTML = `
    <div class="calc-stat-grid">
      <div class="calc-stat"><span>Monthly EMI</span><strong class="tabular-nums">${fmtMoney(emi, 0)}</strong></div>
      <div class="calc-stat"><span>Total Interest</span><strong class="tabular-nums text-red">${fmtMoney(totInt, 0)}</strong></div>
      <div class="calc-stat highlight"><span>Total Repayment</span><strong class="tabular-nums">${fmtMoney(totalPay, 0)}</strong></div>
    </div>
    <div class="split-bar"><div class="split-navy" style="width:${prPct}%"></div><div class="split-green" style="width:${100 - prPct}%;background:#dc2626"></div></div>
    <p class="card-sub">Navy = Principal (${prPct}%) &bull; Red = Interest (${100 - prPct}%)</p>`;
}

/* -------------------------------------------------------------------------
   16. MARKET TICK SIMULATION & MASTER RENDER
   ------------------------------------------------------------------------- */
function tickMarket(silent = false) {
  state.stocks.forEach((s) => {
    const move = (Math.random() - 0.48) * 0.042 * s.beta;
    s.price = Math.max(20, Number((s.price * (1 + move)).toFixed(2)));
    s.history.push(s.price);
    if (s.history.length > 7) s.history.shift();
  });
  state.indices.forEach((idx) => {
    const move = (Math.random() - 0.48) * 0.011;
    idx.value = Number((idx.value * (1 + move)).toFixed(2));
    idx.changePct = Number((idx.changePct + move * 100).toFixed(2));
  });
  checkPendingLimitOrders();
  saveState();
  renderAll();
  if (!silent) toast("Sample prices updated across all 16 stocks.");
}

function renderAll() {
  if (!state) return;
  renderTicker();
  renderOverview();
  renderMarkets();
  renderSimulator();
  renderPortfolio();
  renderAnalytics();
  renderGoals();
  renderAcademy();
  updateCalculators();
}

/* -------------------------------------------------------------------------
   17. EVENT BINDINGS
   ------------------------------------------------------------------------- */
function bindWorkspaceEvents() {
  // Sidebar navigation & jump buttons
  document.querySelectorAll(".side-link").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.querySelectorAll("[data-jump-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.jumpView));
  });

  // Mobile sidebar drawer
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarOverlay").hidden = false;
  });
  document.getElementById("sidebarOverlay").addEventListener("click", () => {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").hidden = true;
  });

  document.getElementById("logoutBtn").addEventListener("click", logoutSession);

  // Global quick stock search
  document.getElementById("globalStockSearch").addEventListener("change", (e) => {
    const q = e.target.value.trim().toUpperCase();
    const match = state.stocks.find((s) => s.ticker === q || s.name.toUpperCase().includes(q));
    if (match) {
      jumpToTrade(match.ticker, "BUY");
      e.target.value = "";
    }
  });

  // Currency toggle
  document.getElementById("currencyToggleBtn").addEventListener("click", () => {
    state.currency = state.currency === "INR" ? "USD" : "INR";
    saveState();
    populateSelects();
    renderAll();
    toast(`Display currency switched to ${state.currency}.`);
  });

  // Market tick
  document.getElementById("simulateTickBtn").addEventListener("click", () => tickMarket(false));
  document.getElementById("autoTickToggle").addEventListener("change", (e) => {
    if (e.target.checked) {
      autoTickTimer = setInterval(() => tickMarket(true), APP_CONFIG.autoTickMs);
      toast("Live Sim started (ticks every 5 seconds).");
    } else {
      clearInterval(autoTickTimer);
      autoTickTimer = null;
      toast("Live Sim paused.");
    }
  });

  // Capital modal openers
  const openCap = () => {
    document.getElementById("modalWalletCurrent").textContent = fmtMoney(state.cashBalance);
    document.getElementById("modalWalletError").hidden = true;
    document.getElementById("capitalModal").hidden = false;
  };
  document.getElementById("openCapitalModalBtn").addEventListener("click", openCap);
  document.getElementById("bannerAddCashBtn").addEventListener("click", openCap);

  document.querySelectorAll("[data-mw-amt]").forEach((c) => c.addEventListener("click", () => {
    document.getElementById("modalWalletAmount").value = c.dataset.mwAmt;
  }));
  document.querySelectorAll("[data-wallet-amt]").forEach((c) => c.addEventListener("click", () => {
    document.getElementById("walletAmount").value = c.dataset.walletAmt;
  }));

  document.getElementById("modalWalletForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = applyWalletChange(document.getElementById("modalWalletAction").value, Number(document.getElementById("modalWalletAmount").value));
    const err = document.getElementById("modalWalletError");
    if (!res.ok) { err.textContent = res.msg; err.hidden = false; return; }
    document.getElementById("capitalModal").hidden = true;
    toast(res.msg);
  });

  document.getElementById("walletForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = applyWalletChange(document.getElementById("walletAction").value, Number(document.getElementById("walletAmount").value));
    const err = document.getElementById("walletError");
    if (!res.ok) { err.textContent = res.msg; err.hidden = false; return; }
    err.hidden = true;
    toast(res.msg);
  });

  // Goals form
  document.getElementById("goalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("goalName").value.trim();
    const target = Number(document.getElementById("goalTarget").value) / getFx();
    const years = Math.max(1, Math.floor(Number(document.getElementById("goalYears").value) || 5));
    if (!name || !Number.isFinite(target) || target <= 0) return;
    state.goals.push({ id: `g-${Date.now()}`, name, target, years });
    document.getElementById("goalName").value = "";
    saveState();
    renderGoals();
    toast(`Goal "${name}" added!`);
  });

  // Timeframes
  document.querySelectorAll("#portfolioTimeframes .tf-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#portfolioTimeframes .tf-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      state.activeTF = b.dataset.tf;
      renderOverview();
    });
  });

  // Market filters & compare
  ["marketSearch", "exchangeFilter", "sectorFilter", "marketSort"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderMarkets);
    document.getElementById(id).addEventListener("change", renderMarkets);
  });
  document.getElementById("compareStockA").addEventListener("change", renderCompare);
  document.getElementById("compareStockB").addEventListener("change", renderCompare);

  // Simulator controls
  document.getElementById("tabBuy").addEventListener("click", () => { state.tradeSide = "BUY"; renderSimulator(); });
  document.getElementById("tabSell").addEventListener("click", () => { state.tradeSide = "SELL"; renderSimulator(); });
  document.getElementById("stockSelect").addEventListener("change", (e) => { state.selectedTicker = e.target.value; renderSimulator(); });
  ["orderType", "inputMode", "limitPriceInput", "orderAmountInput", "orderQtyInput", "realisticFeesToggle"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderSimulator);
    document.getElementById(id).addEventListener("change", renderSimulator);
  });
  document.querySelectorAll("[data-order-amt]").forEach((c) => c.addEventListener("click", () => {
    document.getElementById("orderAmountInput").value = c.dataset.orderAmt;
    renderSimulator();
  }));
  document.getElementById("amtMaxBtn").addEventListener("click", () => {
    const s = getStock(state.selectedTicker);
    const maxVal = state.tradeSide === "BUY" ? state.cashBalance * getFx() : (state.holdings[s.ticker]?.qty || 0) * s.price * getFx();
    document.getElementById("orderAmountInput").value = Math.floor(maxVal);
    renderSimulator();
  });
  document.querySelectorAll("[data-order-qty]").forEach((c) => c.addEventListener("click", () => {
    document.getElementById("orderQtyInput").value = c.dataset.orderQty;
    renderSimulator();
  }));
  document.getElementById("qtyMaxBtn").addEventListener("click", () => {
    const s = getStock(state.selectedTicker);
    const maxQ = state.tradeSide === "BUY" ? Math.floor(state.cashBalance / s.price) : state.holdings[s.ticker]?.qty || 0;
    document.getElementById("orderQtyInput").value = Math.max(1, maxQ);
    renderSimulator();
  });
  document.getElementById("tradeForm").addEventListener("submit", handleTradeSubmit);

  // Portfolio sub-tabs & buttons
  document.querySelectorAll("#portfolioSubTabs .sub-tab").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll("#portfolioSubTabs .sub-tab").forEach((x) => x.classList.remove("active"));
      document.querySelectorAll("#view-portfolio .subpanel").forEach((p) => p.classList.remove("active"));
      t.classList.add("active");
      document.getElementById(t.dataset.subpanel).classList.add("active");
    });
  });
  document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);
  document.getElementById("simulateDividendBtn").addEventListener("click", () => {
    let totalDiv = 0;
    Object.entries(state.holdings).forEach(([t, p]) => {
      const s = getStock(t);
      const qDiv = p.qty * s.price * (s.divYield / 100 / 4);
      totalDiv += qDiv;
    });
    if (totalDiv <= 0.01) {
      toast("No dividend-paying holdings found.", "error");
      return;
    }
    totalDiv = Number(totalDiv.toFixed(2));
    state.cashBalance = Number((state.cashBalance + totalDiv).toFixed(2));
    state.realizedPL = Number((state.realizedPL + totalDiv).toFixed(2));
    state.ledger.unshift({ id: `DIV-${Date.now()}`, time: nowTimeLabel(), type: "DIVIDEND", desc: "Quarterly Simulated Portfolio Dividends", qty: 0, price: 0, charges: 0, amount: totalDiv });
    saveState();
    renderAll();
    toast(`Credited ${fmtMoney(totalDiv)} in sample quarterly dividends!`);
  });

  // Academy sub-tabs (Video Studio, Modules, Flashcards, Exam, Case Studies)
  document.querySelectorAll("#academySubTabs .sub-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#academySubTabs .sub-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll("#view-academy .acad-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.acadPanel).classList.add("active");
    });
  });

  // Video player modal controls
  document.getElementById("videoCloseBtn").addEventListener("click", closeVideoPlayer);
  document.getElementById("videoModal").addEventListener("click", (e) => { if (e.target.id === "videoModal") closeVideoPlayer(); });
  document.getElementById("vidPlayPauseBtn").addEventListener("click", () => {
    vidState.playing = !vidState.playing;
    if (vidState.playing) { startVideoTimer(); renderVideoScene(); }
    else { clearInterval(vidState.timer); stopSpeech(); document.getElementById("vidPlayPauseBtn").textContent = "▶ Play"; }
  });
  document.getElementById("vidPrevBtn").addEventListener("click", () => {
    if (vidState.sceneIdx > 0) { vidState.sceneIdx--; renderVideoScene(); startVideoTimer(); }
  });
  document.getElementById("vidNextBtn").addEventListener("click", () => {
    const vid = VIDEO_LESSONS.find((v) => v.id === vidState.id);
    if (vid && vidState.sceneIdx < vid.scenes.length - 1) { vidState.sceneIdx++; renderVideoScene(); startVideoTimer(); }
  });
  document.getElementById("vidProgressTrack").addEventListener("click", (e) => {
    const vid = VIDEO_LESSONS.find((v) => v.id === vidState.id);
    if (!vid) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    vidState.sceneIdx = Math.min(vid.scenes.length - 1, Math.floor(ratio * vid.scenes.length));
    renderVideoScene();
    startVideoTimer();
  });
  document.getElementById("vidVoiceBtn").addEventListener("click", (e) => {
    vidState.voice = !vidState.voice;
    e.target.textContent = vidState.voice ? "🔊 Voice On" : "🔇 Voice Off";
    e.target.classList.toggle("voice-on", vidState.voice);
    if (!vidState.voice) stopSpeech();
    else { const vid = VIDEO_LESSONS.find((v) => v.id === vidState.id); if (vid) speakText(vid.scenes[vidState.sceneIdx].caption); }
  });
  document.getElementById("vidSpeedBtn").addEventListener("click", (e) => {
    const speeds = [1, 1.25, 1.5];
    vidState.speed = speeds[(speeds.indexOf(vidState.speed) + 1) % speeds.length];
    e.target.textContent = `${vidState.speed}x`;
    if (vidState.playing) startVideoTimer();
  });
  document.getElementById("vidMarkWatchedBtn").addEventListener("click", () => {
    if (vidState.id && !state.watchedVideos.includes(vidState.id)) {
      state.watchedVideos.push(vidState.id);
      saveState();
      renderAcademy();
      toast("Video marked watched! Earned +50 XP.");
    }
    const mwBtn = document.getElementById("vidMarkWatchedBtn");
    mwBtn.textContent = "Watched ✓";
    mwBtn.disabled = true;
  });

  // 3D Flashcards controls
  const fcEl = document.getElementById("flashcardEl");
  const toggleFlip = () => fcEl.classList.toggle("flipped");
  fcEl.addEventListener("click", toggleFlip);
  fcEl.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleFlip(); } });
  document.getElementById("fcPrevBtn").addEventListener("click", () => {
    fcEl.classList.remove("flipped");
    fcIndex = (fcIndex - 1 + fcOrder.length) % fcOrder.length;
    renderFlashcard();
  });
  document.getElementById("fcNextBtn").addEventListener("click", () => {
    fcEl.classList.remove("flipped");
    fcIndex = (fcIndex + 1) % fcOrder.length;
    renderFlashcard();
  });
  document.getElementById("fcShuffleBtn").addEventListener("click", () => {
    fcEl.classList.remove("flipped");
    fcOrder.sort(() => Math.random() - 0.5);
    fcIndex = 0;
    renderFlashcard();
    toast("Flashcards shuffled!");
  });
  document.getElementById("fcMasterBtn").addEventListener("click", () => {
    const card = FLASHCARDS[fcOrder[fcIndex]];
    if (!state.masteredCards.includes(card.id)) {
      state.masteredCards.push(card.id);
      saveState();
      renderAcademy();
      toast(`Mastered "${card.term}" (+15 XP)!`);
    }
  });

  // Learning filters & modals
  document.querySelectorAll("#learnFilters .pill-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#learnFilters .pill-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      state.activeLearnCat = b.dataset.learnCat;
      renderAcademy();
    });
  });
  document.getElementById("lessonCompleteBtn").addEventListener("click", () => {
    if (currentLessonId && !state.completedModules.includes(currentLessonId)) {
      state.completedModules.push(currentLessonId);
      saveState();
      renderAcademy();
      toast("Module marked complete!");
    }
    document.getElementById("lessonModal").hidden = true;
  });

  // Certificate & Print
  document.getElementById("openCertificateBtn").addEventListener("click", () => {
    document.getElementById("certStudentName").textContent = currentUser.fullName;
    document.getElementById("certAccountId").textContent = `@${currentUser.username}`;
    document.getElementById("certDate").textContent = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    document.getElementById("certScore").textContent = `${state.completedModules.length} / ${MODULES.length}`;
    document.getElementById("certModal").hidden = false;
  });
  document.getElementById("printCertBtn").addEventListener("click", () => window.print());
  document.getElementById("printReportBtn").addEventListener("click", () => window.print());

  // Close modals
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => { document.getElementById(btn.dataset.closeModal).hidden = true; });
  });
  document.querySelectorAll(".modal-backdrop").forEach((bd) => {
    bd.addEventListener("click", (e) => { if (e.target === bd) bd.hidden = true; });
  });

  // Calculator tabs & inputs
  document.querySelectorAll("#calcTabs .sub-tab").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll("#calcTabs .sub-tab").forEach((x) => x.classList.remove("active"));
      document.querySelectorAll(".calc-panel").forEach((p) => p.classList.remove("active"));
      t.classList.add("active");
      document.getElementById(`calc-${t.dataset.calc}`).classList.add("active");
    });
  });
  ["sipMonthly", "sipRate", "sipYears", "lsPrincipal", "lsRate", "lsInflation", "lsYears", "emiPrincipal", "emiRate", "emiYears"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalculators);
  });
}

/* -------------------------------------------------------------------------
   18. BOOTSTRAP APPLICATION
   ------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  bindAuth();
  bindWorkspaceEvents();

  // Restore saved login session if present
  const savedUser = localStorage.getItem(APP_CONFIG.sessionKey) || sessionStorage.getItem(APP_CONFIG.sessionKey);
  if (savedUser) {
    const match = getUsers().find((u) => u.username === savedUser);
    if (match) launchSession(match, true);
  }
});
