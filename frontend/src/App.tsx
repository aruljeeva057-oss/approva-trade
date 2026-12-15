import {
  Activity,
  BookOpen,
  BrainCircuit,
  ChartNoAxesCombined,
  Eye,
  GraduationCap,
  IndianRupee,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

const demoStocks = [
  { symbol: "DEMO-01", company: "Sample Company One", price: "₹1,245.00", change: "+1.82%", positive: true },
  { symbol: "DEMO-02", company: "Sample Company Two", price: "₹842.50", change: "-0.64%", positive: false },
  { symbol: "DEMO-03", company: "Sample Company Three", price: "₹2,110.00", change: "+0.95%", positive: true },
  { symbol: "DEMO-04", company: "Sample Company Four", price: "₹568.20", change: "-1.12%", positive: false },
];

const lessons = [
  { title: "Stock market basics", detail: "Understand shares, exchanges and indices.", icon: BookOpen },
  { title: "Risk management", detail: "Learn about capital protection and risk.", icon: ShieldCheck },
  { title: "Technical analysis", detail: "Explore charts, trends and indicators.", icon: ChartNoAxesCombined },
];

export default function App() {
  return (
    <main className="page-shell dashboard-shell">
      <nav className="topbar">
        <a className="brand" href="/">
          <span className="brand-mark">A</span> APRAVA <b>TRADE</b>
        </a>
        <span className="status"><i /> DEMO ENVIRONMENT</span>
      </nav>

      <div className="demo-banner">
        <ShieldCheck size={18} />
        <div>
          <strong>DEMO — NOT LIVE MARKET DATA — NOT FOR TRADING</strong>
          <span>All displayed market figures are fictional examples for learning purposes.</span>
        </div>
      </div>

      <section className="dashboard-heading">
        <div>
          <p className="eyebrow">YOUR MARKET LEARNING SPACE</p>
          <h1>Market <span>dashboard.</span></h1>
          <p className="hero-copy">Explore market concepts, practise with virtual money and improve your financial knowledge.</p>
        </div>
        <div className="demo-profile">
          <span className="profile-avatar">G</span>
          <span>Guest learner<small>Preview account</small></span>
        </div>
      </section>

      <section className="dashboard-grid">
        <article className="dashboard-card">
          <div className="card-label"><Wallet size={17} /> Virtual starting capital</div>
          <strong>₹1,00,000</strong>
          <small>Illustrative paper-trading balance</small>
        </article>
        <article className="dashboard-card">
          <div className="card-label"><TrendingUp size={17} /> Portfolio value</div>
          <strong>₹1,00,000</strong>
          <small>Demo value · No real holdings</small>
        </article>
        <article className="dashboard-card">
          <div className="card-label"><Activity size={17} /> Today's activity</div>
          <strong>0 orders</strong>
          <small>Paper trading is in development</small>
        </article>
        <article className="dashboard-card">
          <div className="card-label"><GraduationCap size={17} /> Learning progress</div>
          <strong>Getting started</strong>
          <small>Begin with the lessons below</small>
        </article>
      </section>

      <section className="market-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ILLUSTRATIVE DATA</p>
            <h2>Sample market watch</h2>
          </div>
          <span className="demo-tag">FICTIONAL DATA</span>
        </div>
        <div className="market-table-wrap">
          <table className="market-table">
            <thead>
              <tr><th>Symbol</th><th>Company</th><th>Sample price</th><th>Sample change</th></tr>
            </thead>
            <tbody>
              {demoStocks.map((stock) => (
                <tr key={stock.symbol}>
                  <td><strong>{stock.symbol}</strong></td>
                  <td>{stock.company}</td>
                  <td>{stock.price}</td>
                  <td className={stock.positive ? "positive" : "negative"}>{stock.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">These fictional companies and values do not represent actual listed securities or market performance.</p>
      </section>

      <section className="learning-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BUILD YOUR KNOWLEDGE</p>
            <h2>Learn the market</h2>
          </div>
          <span className="demo-tag">COMING SOON</span>
        </div>
        <div className="learning-grid">
          {lessons.map(({ title, detail, icon: Icon }) => (
            <article className="learning-card" key={title}>
              <div className="feature-icon"><Icon size={21} /></div>
              <h3>{title}</h3>
              <p>{detail}</p>
              <span className="coming">LESSONS IN DEVELOPMENT</span>
            </article>
          ))}
        </div>
      </section>

      <section className="assistant-panel">
        <div className="feature-icon"><BrainCircuit size={23} /></div>
        <div>
          <p className="eyebrow">AI MARKET LEARNING</p>
          <h2>Your learning assistant is coming.</h2>
          <p>Ask questions about investing concepts, market terminology and risk management when the AI service is ready.</p>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} APPROVA Global Tech</span>
        <span>Educational demo · Not investment advice · No real-money trading</span>
      </footer>
    </main>
  );
}
