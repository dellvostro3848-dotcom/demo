# Investify — Digital Financial Literacy & Investment Simulator

An institutional-style, multi-view web application built for a **BBA Final-Year Academic Project** (**Stage 1: Frontend Prototype** using HTML5, CSS3, and Vanilla JavaScript).

> **Academic Disclaimer:** All stock prices, benchmark indices, and financial figures are **realistic educational sample data**. No real money, live stock exchanges, or real brokerage accounts are connected. Login authentication runs locally in browser `localStorage` for Stage 1 demonstration and will move to **Python Flask + SQLite** in Stage 2.

---

## Demo Login Credentials

- **Username:** `bba_student`
- **Password:** `Investify@2026`
- Or click **Auto-Fill & Login** on the sign-in screen!
- You can also switch to **Create Account**, enter your own name/username/password, and choose **any custom starting virtual capital** (e.g., ₹1 Lakh, ₹5 Lakh, ₹10 Lakh, ₹1 Crore, or any exact number).

---

## Major Features Included

1. **Institutional Login & Register Screen**
   - Split-screen banking-grade authentication page with password show/hide toggle, Remember Me, per-user isolated data, and clean Logout.
2. **8-View Sidebar Workspace**
   - **Overview Dashboard:** 4 KPI cards, 4 simulated benchmark indices (`NIFTY 50`, `SENSEX`, `NASDAQ 100`, `BANK NIFTY`), scrolling live-style sample ticker tape, interactive Portfolio Trajectory chart, Sector Donut chart, Health Score ring, Top Movers, and Watchlist.
   - **Famous Markets Explorer (16 Stocks):**
     - **Indian Famous (NSE Sample):** `RELIANCE`, `TCS`, `HDFCBANK`, `INFY`, `ICICIBANK`, `SBIN`, `ITC`, `TATAMOTORS`, `BHARTIARTL`, `SUNPHARMA`
     - **Global Famous (NASDAQ Sample):** `AAPL`, `MSFT`, `NVDA`, `GOOGL`, `AMZN`, `TSLA`
     - Includes search, market/sector filters, sorting, **Watchlist Stars**, 7D sparklines, and a **Side-by-Side Stock Comparison Tool**.
   - **Advanced Trading Desk:**
     - Enter orders by **Exact Amount (₹/$)** OR **Share Quantity**.
     - Supports **Market Orders (instant)** and **Limit Orders (auto-fills on Market Tick)**.
     - Realistic brokerage/STT fee estimate toggle (`0.10%`).
     - Stock deep-dive chart, 52W High/Low range bar, Market Cap, P/E, EPS, ROE, Dividend Yield, Debt/Equity, Beta, and educational analyst notes.
   - **Portfolio & Ledger:**
     - Holdings with weight %, P&L, Pending Limit Orders, full transaction ledger, **Credit Sample Dividends**, and **Export CSV Statement**.
   - **Risk & Analytics Lab:**
     - Dynamic **Portfolio Health Score (0–100)** covering diversification, concentration safety, and cash cushion, plus weighted **Portfolio Beta**, actionable insights, and sector exposure bars.
   - **Capital & Financial Goals:**
     - **Virtual Capital Manager:** Deposit, withdraw, or set **ANY custom cash balance** at any time.
     - **Goal-Based Investing Planner:** Track custom life goals against net worth with estimated required monthly SIP.
   - **Investify Multimedia Academy (5 Interactive Tabs + XP & Rank System):**
     - **🎬 Video Studio (6 Lessons):** Built-in **animated narrated explainer player** (Play/Pause, scene scrubber, speed `1x–1.5x`, live captions, optional **Web Speech API voice narration** — works 100% offline!) plus direct curated **YouTube / Khan Academy / Zerodha Varsity** links.
     - **📚 Modules & Lessons (8 Modules):** Structured guides with category filters and mini quizzes (`+40 XP` each).
     - **🃏 3D Flip Flashcards (12 Terms):** Click/Space to flip key formulas, shuffle, and mark mastered (`+15 XP` each).
     - **🏆 Mastery Exam (10 Questions):** Timed-feel scored exam with instant grade (`A+/A/B`), detailed explanations, retake button, and `+100 XP`.
     - **💼 BBA Case Studies (3 Scenarios):** Real-world compounding, crash diversification, and scam-protection business cases (`+40 XP` each).
     - **Certificate Preview:** Printable personalized certificate displaying your name, account ID, and progress.
   - **3 Quantitative Calculators:**
     - Monthly SIP, Lump Sum + Inflation Adjusted Real Value, and Loan EMI (enter any custom amount).
   - **Extras:** `₹ INR` ↔ `$ USD` display toggle, **Printable Report**, **Tick Prices**, and **Live Sim** auto-update toggle.

---

## Project Files

| File | Purpose |
| --- | --- |
| `index.html` | Multi-view semantic HTML5 workspace including Login/Register screen, sidebar, 8 views, and modals. |
| `style.css` | Institutional navy blue, white, and emerald green theme with responsive breakpoints and `@media print` report formatting. |
| `script.js` | Authentication, 16 famous sample stocks, custom-amount trading engine, Limit Orders, SVG charts, Risk Analyzer, Goals, Academy, Calculators, and CSV export. |
| `README.md` | Project documentation, demo credentials, and preview instructions. |
| `.gitignore` | Git ignore rules for OS/editor files and upcoming Stage 2 Python Flask / SQLite files. |

---

## How to Run & Preview in Google Chrome

1. Open **Documents → final year project** (`C:\Users\Dell\OneDrive\Documents\final year project`).
2. Right-click **`index.html`** → **Open with** → **Google Chrome**.
3. Click **Auto-Fill & Login** (or create your own account with any starting amount).
4. Works 100% offline — no external packages or internet connection required!

---

## Stage 2 Roadmap (Next Step)

- Replace client-side `localStorage` auth and storage with **Python Flask** backend and **SQLite** database (`users`, `holdings`, `orders`, `ledger`, `goals`, `progress`).
- Add password hashing via `werkzeug.security` and REST API endpoints.
