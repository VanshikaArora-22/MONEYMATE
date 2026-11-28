import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { PieChart, TrendingUp, FileText, GraduationCap, ArrowRight, Activity, ArrowUpRight, ArrowDownRight } from "lucide-react";

const features = [
  { title: "Expense Tracking", desc: "Log your income and expenses to see exactly where your money goes.", icon: <PieChart size={24} /> },
  { title: "Invest Simulator", desc: "Practice trading stocks and crypto with ₹1,00,000 virtual cash.", icon: <TrendingUp size={24} /> },
  { title: "Taxation", desc: "Calculate your income tax easily with our old vs new regime estimator.", icon: <FileText size={24} /> },
  { title: "Financial Education", desc: "Interactive lessons and scenarios to help you make better decisions.", icon: <GraduationCap size={24} /> }
];

const steps = [
  { step: "01", title: "Create an Account", desc: "Sign up in seconds. No credit card required." },
  { step: "02", title: "Track & Learn", desc: "Log expenses, take interactive lessons, and understand your spending." },
  { step: "03", title: "Simulate & Grow", desc: "Trade with virtual money, apply your knowledge, and build confidence." }
];

const marketData = [
  { symbol: "NIFTY 50", price: "22,403.20", change: "+1.2%", isUp: true },
  { symbol: "SENSEX", price: "73,651.35", change: "+0.8%", isUp: true },
  { symbol: "RELIANCE", price: "2,890.50", change: "-0.4%", isUp: false },
  { symbol: "BTC/INR", price: "58,45,000", change: "+4.5%", isUp: true },
  { symbol: "TCS", price: "3,750.10", change: "+1.1%", isUp: true },
  { symbol: "HDFCBANK", price: "1,680.00", change: "-1.2%", isUp: false },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrapper">
      <div className="ticker-wrap">
        <div className="ticker">
          {[...marketData, ...marketData].map((data, i) => (
            <div className="ticker-item" key={i}>
              <span className="ticker-symbol">{data.symbol}</span>
              <span className="ticker-price">{data.price}</span>
              <span className={data.isUp ? "ticker-change up" : "ticker-change down"}>
                {data.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {data.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      <nav className="landing-nav">
        <h1 className="logo">Money<span>Mate</span></h1>
        {/* Navbar button default Login pe le jayega */}
        <button className="btn glow-btn" onClick={() => navigate("/auth")}>Login / Sign Up</button>
      </nav>

      <section className="hero-section">
        <div className="trading-grid-bg"></div>
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="glow-orb orb-1" />
        <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="glow-orb orb-2" />

        <motion.div className="hero-content" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="badge">
            <Activity size={16} style={{ marginRight: 8 }} /> The Ultimate Market Simulator
          </motion.div>
          <motion.h1 variants={itemVariants} className="hero-title">
            Master the Markets.<br/><span className="text-gradient">Learn, Track, and Invest.</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            Your all-in-one platform to learn personal finance, track expenses, simulate real-time investments, and calculate taxes. No real money at risk.
          </motion.p>
          <motion.div variants={itemVariants} className="hero-buttons">
            {/* Yahan state pass ki hai taaki Sign Up form khule */}
            <button className="btn large glow-btn" onClick={() => navigate("/auth", { state: { isSignup: true } })}>
              Start Trading Free <ArrowRight size={18} style={{ marginLeft: 8 }} />
            </button>
            <button className="btn large outline-btn" onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}>
              Explore Features
            </button>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.3, type: "spring" }} className="trading-mockup">
          <div className="mockup-header">
            <div className="mockup-title"><TrendingUp size={18} color="#10b981" /> RELIANCE <span className="badge-up">+2.4%</span></div>
            <div className="mockup-time">1D</div>
          </div>
          <div className="mockup-price">
            <h3>₹2,890.50</h3><p>+₹68.20 Today</p>
          </div>
          <div className="candlestick-chart">
            <svg viewBox="0 0 300 120" preserveAspectRatio="none">
              <line x1="20" y1="80" x2="20" y2="110" stroke="#10b981" strokeWidth="2" /><rect x="15" y="85" width="10" height="20" fill="#10b981" />
              <line x1="60" y1="60" x2="60" y2="90" stroke="#10b981" strokeWidth="2" /><rect x="55" y="65" width="10" height="15" fill="#10b981" />
              <line x1="140" y1="40" x2="140" y2="70" stroke="#10b981" strokeWidth="2" /><rect x="135" y="45" width="10" height="20" fill="#10b981" />
              <line x1="220" y1="20" x2="220" y2="50" stroke="#10b981" strokeWidth="2" /><rect x="215" y="25" width="10" height="15" fill="#10b981" />
              <line x1="40" y1="70" x2="40" y2="100" stroke="#ef4444" strokeWidth="2" /><rect x="35" y="75" width="10" height="15" fill="#ef4444" />
              <line x1="100" y1="50" x2="100" y2="80" stroke="#ef4444" strokeWidth="2" /><rect x="95" y="60" width="10" height="15" fill="#ef4444" />
              <line x1="180" y1="30" x2="180" y2="60" stroke="#ef4444" strokeWidth="2" /><rect x="175" y="40" width="10" height="15" fill="#ef4444" />
              <line x1="260" y1="10" x2="260" y2="40" stroke="#ef4444" strokeWidth="2" /><rect x="255" y="15" width="10" height="15" fill="#ef4444" />
            </svg>
          </div>
        </motion.div>
      </section>

      <section id="features" className="features-section">
        <div className="section-header">
          <h2>Everything you need to master your finances</h2>
          <p>Powerful tools designed to help you build wealth and financial knowledge.</p>
        </div>
        <motion.div className="features-grid" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants}>
          {features.map((f, i) => (
            <motion.div variants={itemVariants} className="feature-card" key={i}>
              <div className="feature-icon-wrapper">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="how-it-works">
        <div className="section-header">
          <h2>How FinGuru Works</h2>
          <p>Your journey to financial freedom in three simple steps.</p>
        </div>
        <motion.div className="steps-grid" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          {steps.map((s, i) => (
            <motion.div variants={itemVariants} className="step-card" key={i}>
              <div className="step-number">{s.step}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="bottom-cta">
        <h2>Ready to take control of your financial future?</h2>
        <p>Join FinGuru today and start your journey to financial freedom.</p>
        {/* Yahan bhi state pass ki hai taaki Sign Up form khule */}
        <button className="btn large glow-btn" onClick={() => navigate("/auth", { state: { isSignup: true } })}>
          Create Free Account
        </button>
      </section>

      <footer className="landing-footer">
        <p>© 2026 FinGuru. Built for educational purposes.</p>
      </footer>
    </div>
  );
}