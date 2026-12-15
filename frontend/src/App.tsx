import { Activity, BookOpen, BrainCircuit, ChartNoAxesCombined, ShieldCheck } from "lucide-react";

const features = [
  { icon: ChartNoAxesCombined, title: "Market intelligence", text: "Understand NSE and BSE market information with source and timestamp transparency." },
  { icon: BrainCircuit, title: "AI-assisted learning", text: "Explore company fundamentals and trading concepts. AI will be enabled only after a real provider is configured." },
  { icon: Activity, title: "Paper trading", text: "Practise with virtual portfolios. This platform will not place real-money orders." },
  { icon: BookOpen, title: "Learn at your pace", text: "Build market knowledge with beginner-friendly lessons and risk explanations." },
];

export default function App() {
  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="/"><span className="brand-mark">A</span> APRAVA <b>TRADE</b></a>
        <span className="status"><i /> Early preview</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">INDIAN MARKET INTELLIGENCE · NSE / BSE</p>
        <h1>Smarter stock market decisions.<br /><span>Stronger market knowledge.</span></h1>
        <p className="hero-copy">A clearer way to learn the markets, understand companies and practise trading — powered by transparent data and responsible AI.</p>
        <div className="plan-row"><div className="plan"><small>FREE FOR EVERYONE</small><strong>₹0</strong><span>All platform features — free</span></div></div>
        <a className="explore-button" href="#platform-features">Explore Preview <span aria-hidden="true">↓</span></a>
        <p className="notice"><ShieldCheck size={16} /> Paper trading only. No real-money trades or guaranteed returns.</p>
        <p className="market-data-notice">Market data is not currently connected to a verified live or delayed data provider. No real market prices are displayed.</p>
      </section>
      <section className="auth-panel" aria-label="Preview information">
        <div className="auth-heading">
          <div className="feature-icon"><ShieldCheck size={20} /></div>
          <div><h2>Welcome to the early preview</h2><p>APRAVA TRADE is under active development.</p></div>
        </div>
        <div className="signed-in">
          <strong>Online accounts coming soon</strong>
          <span>Registration, sign-in and personal portfolios are not available in this preview.</span>
          <small>Market analysis, AI assistance and paper trading features are still being developed.</small>
        </div>
      </section>
      <section id="platform-features" className="feature-grid" aria-label="Platform capabilities">
        {features.map(({ icon: Icon, title, text }) => (
          <article className="feature-card" key={title}>
            <div className="feature-icon"><Icon size={21} /></div>
            <h2>{title}</h2><p>{text}</p><span className="coming">IN DEVELOPMENT</span>
          </article>
        ))}
      </section>
      <footer>© {new Date().getFullYear()} APPROVA Global Tech · Market information may be delayed and is not investment advice.</footer>
    </main>
  );
}
