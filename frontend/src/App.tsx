import { useState, type FormEvent } from "react";
import { Activity, BookOpen, BrainCircuit, ChartNoAxesCombined, ShieldCheck, UserRound } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const features = [
  { icon: ChartNoAxesCombined, title: "Market intelligence", text: "Understand NSE and BSE market information with source and timestamp transparency." },
  { icon: BrainCircuit, title: "AI-assisted learning", text: "Explore company fundamentals and trading concepts. AI will be enabled only after a real provider is configured." },
  { icon: Activity, title: "Paper trading", text: "Practise with virtual portfolios. This platform will not place real-money orders." },
  { icon: BookOpen, title: "Learn at your pace", text: "Build market knowledge with beginner-friendly lessons and risk explanations." },
];

type AuthResult = {
  token: string;
  token_type: string;
  expires_in: number;
  user: { id: string; email: string; display_name: string; plan: string };
};

export default function App() {
  const [mode, setMode] = useState<"login" | "register">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [account, setAccount] = useState<AuthResult | null>(() => {
    const token = sessionStorage.getItem("approva_token");
    const user = sessionStorage.getItem("approva_user");
    if (!token || !user) return null;
    try {
      return { token, token_type: "Bearer", expires_in: 0, user: JSON.parse(user) };
    } catch {
      sessionStorage.removeItem("approva_token");
      sessionStorage.removeItem("approva_user");
      return null;
    }
  });

  async function submitAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const endpoint = mode === "register" ? "register" : "login";
      const payload = mode === "register"
        ? { email, password, display_name: name }
        : { email, password };
      const response = await fetch(`${API_BASE}/api/v1/auth/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Authentication failed. Please try again.");
      const result = data as AuthResult;
      sessionStorage.setItem("approva_token", result.token);
      sessionStorage.setItem("approva_user", JSON.stringify(result.user));
      setAccount(result);
      setPassword("");
      setMessage(mode === "register" ? "Your FREE account has been created." : "You are signed in.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not connect to the API.");
    } finally {
      setBusy(false);
    }
  }

  function signOut() {
    sessionStorage.removeItem("approva_token");
    sessionStorage.removeItem("approva_user");
    setAccount(null);
    setMessage("You have signed out.");
  }

  return <main className="page-shell">
    <nav className="topbar">
      <a className="brand" href="/"><span className="brand-mark">A</span> APPROVA <b>TRADE</b></a>
      {account
        ? <div className="account-chip"><span>{account.user.display_name} · {account.user.plan}</span><button className="text-button" onClick={signOut}>Sign out</button></div>
        : <span className="status"><i /> Foundation release</span>}
    </nav>
    <section className="hero">
      <p className="eyebrow">INDIAN MARKET INTELLIGENCE · NSE / BSE</p>
      <h1>Smarter stock market decisions.<br /><span>Stronger market knowledge.</span></h1>
      <p className="hero-copy">A clearer way to learn the markets, understand companies and practise trading — powered by transparent data and responsible AI.</p>
      <div className="plan-row"><div className="plan"><small>FREE</small><strong>₹0</strong><span>Core learning tools</span></div><div className="plan premium"><small>PREMIUM</small><strong>₹10 <em>/ month</em></strong><span>Advanced tools — planned</span></div></div>
      <p className="notice"><ShieldCheck size={16} /> Paper trading only. No real-money trades or guaranteed returns.</p>
    </section>

    <section className="auth-panel" aria-label="Account access">
      <div className="auth-heading"><div className="feature-icon"><UserRound size={20} /></div><div><h2>{account ? "Your account" : mode === "register" ? "Create your free account" : "Welcome back"}</h2><p>{account ? "You are signed in to APPROVA TRADE." : "Register or sign in to get started."}</p></div></div>
      {account ? <div className="signed-in"><strong>{account.user.display_name}</strong><span>{account.user.email}</span><small>Current plan: {account.user.plan}</small></div> : <>
        <div className="auth-tabs"><button className={mode === "register" ? "active" : ""} onClick={() => { setMode("register"); setMessage(""); }}>Create account</button><button className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setMessage(""); }}>Sign in</button></div>
        <form onSubmit={submitAuth}>
          {mode === "register" && <label>Your name<input value={name} onChange={e => setName(e.target.value)} autoComplete="name" maxLength={80} required placeholder="Your name" /></label>}
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" maxLength={254} required placeholder="you@example.com" /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === "register" ? "new-password" : "current-password"} minLength={mode === "register" ? 12 : 1} maxLength={128} required placeholder={mode === "register" ? "At least 12 characters" : "Your password"} /></label>
          <button className="auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "register" ? "Create FREE account" : "Sign in"}</button>
        </form>
      </>}
      {message && <p className="auth-message" role="status">{message}</p>}
      <p className="auth-footnote">Passwords are securely hashed by the API. Never reuse a password from another service.</p>
    </section>

    <section className="feature-grid" aria-label="Platform capabilities">{features.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}><div className="feature-icon"><Icon size={21} /></div><h2>{title}</h2><p>{text}</p><span className="coming">IN DEVELOPMENT</span></article>)}</section>
    <footer>© {new Date().getFullYear()} APPROVA Global Tech · Market information may be delayed and is not investment advice.</footer>
  </main>;
}
