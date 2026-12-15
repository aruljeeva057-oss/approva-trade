import { Activity, BookOpen, BrainCircuit, ChartNoAxesCombined, ShieldCheck } from "lucide-react";

const features = [
  { icon: ChartNoAxesCombined, title: "Market intelligence", text: "Understand NSE and BSE market information with source and timestamp transparency." },
  { icon: BrainCircuit, title: "AI-assisted learning", text: "Explore company fundamentals and trading concepts. AI will be enabled only after a real provider is configured." },
  { icon: Activity, title: "Paper trading", text: "Practise with virtual portfolios. This platform will not place real-money orders." },
  { icon: BookOpen, title: "Learn at your pace", text: "Build market knowledge with beginner-friendly lessons and risk explanations." },
];

export default function App() {
  return <main className="page-shell">
    <nav className="topbar"><a className="brand" href="/"><span className="brand-mark">A</span> APPROVA <b>TRADE</b></a><span className="status"><i /> Foundation release</span></nav>
    <section className="hero"><p className="eyebrow">INDIAN MARKET INTELLIGENCE · NSE / BSE</p>
      <h1>Smarter stock market decisions.<br /><span>Stronger market knowledge.</span></h1>
      <p className="hero-copy">A clearer way to learn the markets, understand companies and practise trading — powered by transparent data and responsible AI.</p>
      <div className="plan-row"><div className="plan"><small>FREE</small><strong>₹0</strong><span>Core learning tools</span></div><div className="plan premium"><small>PREMIUM</small><strong>₹10 <em>/ month</em></strong><span>Advanced tools — planned</span></div></div>
      <p className="notice"><ShieldCheck size={16} /> Paper trading only. No real-money trades or guaranteed returns.</p>
    </section>
    <section className="feature-grid" aria-label="Platform capabilities">{features.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}><div className="feature-icon"><Icon size={21} /></div><h2>{title}</h2><p>{text}</p><span className="coming">IN DEVELOPMENT</span></article>)}</section>
    <footer>© {new Date().getFullYear()} APPROVA Global Tech · Market information may be delayed and is not investment advice.</footer>
  </main>;
}
