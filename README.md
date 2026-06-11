# AI Financial Twin – Next Gen Expense Tracker (SaaS MVP)

AI Financial Twin is a startup-level, premium personal wealth engine that simulates, predicts, and audits user spending profiles. Built with an Apple-inspired glassmorphic interface, dark/light theme options, and a mobile-responsive persistent sidebar, it features predictive simulators, natural language assistants, and gamified challenges.

---

## Technical Stack

- **Frontend client**: React.js (Vite template), Tailwind CSS, Recharts, Framer Motion, Lucide Icons, React Router Dom.
- **Backend API**: Node.js, Express.js.
- **Database**: MongoDB (via Mongoose driver).
- **Authentication**: JWT tokens.
- **Data Persistence**: Offline-First LocalStorage Sync Fallback (Self-healing).

---

## File Structure

```
ai-financial-twin/
│
├── client/                 # React UI Client
│   ├── src/
│   │   ├── components/     # Reusable widgets (Sidebar, Navbar, Chatbot)
│   │   ├── context/        # State Provider (Dual Mode API / Mock Storage)
│   │   ├── pages/          # Application views (Dashboard, Twin, Insights)
│   │   ├── index.css       # Tailwind properties & glass styles
│   │   └── main.jsx        # Tree entrypoint
│   └── package.json        # Frontend config
│
├── server/                 # Express REST Server
│   ├── index.js            # Router mapping & memory DB array
│   └── package.json        # Backend config
│
└── README.md               # Setup Guide
```

---

## Installation & Setup

Ensure you have **Node.js (v18+)** installed.

### 1. Initialize client Dependencies
Open your shell terminal, navigate to the `client` folder, install libraries, and run the hot-reloading development server:
```bash
cd client
npm install
npm run dev
```
Once active, click the local link (e.g. `http://localhost:5173`) to launch the application.

### 2. Initialize server API (Optional)
In a separate terminal tab, navigate to the `server` folder and run the REST API server:
```bash
cd server
npm install
npm start
```
The server will run on port `5000`. The client application is configured to connect to it automatically. If the server is offline, the client seamlessly falls back to **LocalStorage Simulated Mode** using pre-populated transactions, budget limits, and sandbox options.

---

## Flagship Features Checklist

1. **AI Financial Twin (What-If Simulator)**: Projects net wealth over 1 to 12 months using line charts. Simulate loss of income, 20% salary increases, or 90,000 laptop purchases.
2. **Interactive AI Chatbot**: An overlay panel reading transaction arrays to answer natural queries (e.g., "Where did I spend the most?", "How much did I save?").
3. **Behavioral Mood Analysis**: Select emotions (Happy, Stressed, Tired) when submitting expenses. Generates donut charts and alerts indicating "You spend 38% more while stressed."
4. **PWA Offline Support**: State sync fallback ensuring immediate operability.
5. **Eco Footprint Calculator**: Estimates spending-to-CO2eq ratios, providing cost-saving alternatives.
6. **Gamified challenges**: Completing Streak checklists awards XP tokens and unlocks Badges.
