import { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { useLearn } from "../context/LearnContext";
import { stocksList } from "../data/stocks";
import { inr } from "../utils/format";
import { useNavigate } from "react-router-dom";
import { 
  Wallet, TrendingUp, Flame, LineChart, 
  BrainCircuit, BookOpen, ArrowUpRight, 
  Briefcase, TrendingDown, ArrowRight
} from "lucide-react";

// Sample Candlestick Data (Illustrative only, not live data)
const candleData = [
  { open: 40, close: 65, high: 70, low: 35 },
  { open: 65, close: 55, high: 72, low: 50 },
  { open: 55, close: 80, high: 85, low: 52 },
  { open: 80, close: 70, high: 88, low: 68 },
  { open: 70, close: 95, high: 100, low: 65 },
  { open: 95, close: 85, high: 105, low: 82 },
  { open: 85, close: 110, high: 115, low: 80 },
  { open: 110, close: 125, high: 130, low: 105 },
  { open: 125, close: 115, high: 132, low: 110 },
  { open: 115, close: 140, high: 145, low: 112 },
  { open: 140, close: 130, high: 148, low: 128 },
  { open: 130, close: 155, high: 160, low: 125 },
];

export default function Dashboard() {
  const { portfolio, virtualCash } = useApp();
  const { completed } = useLearn();
  const navigate = useNavigate();

  const userData = JSON.parse(localStorage.getItem("finguru_user"));
  const userName = userData?.name || "Trader";

  // --- Typewriter Animation Logic ---
  const fullText = `Namaste, ${userName}!`;
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [showEmoji, setShowEmoji] = useState(false);
  const typewriterRef = useRef(false); 

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayText(fullText);
      setShowEmoji(true);
      setIsTyping(false);
      return;
    }

    if (typewriterRef.current) return;
    typewriterRef.current = true;

    let currentIndex = 0;
    const speed = 65; 

    const typeChar = () => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
        setTimeout(typeChar, speed);
      } else {
        setIsTyping(false);
        setTimeout(() => setShowEmoji(true), 200); 
      }
    };

    setTimeout(typeChar, 300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // --- End Typewriter Logic ---

  // Calculate Stats
  const investedAmount = portfolio.reduce((acc, item) => acc + (item.qty * item.buyPrice), 0);
  const currentPortfolioValue = investedAmount * 1.045; 
  const totalPnl = currentPortfolioValue - investedAmount;
  const totalValue = currentPortfolioValue + virtualCash;

  const recentTrades = [...portfolio].reverse().slice(0, 4);
  const topMovers = stocksList.slice(0, 4);

  // SVG Dimensions
  const svgWidth = 600;
  const svgHeight = 200;
  const padding = 20;
  
  const maxPrice = 170;
  const minPrice = 20;
  const chartHeight = svgHeight - padding * 2;
  const getY = (price) => svgHeight - padding - ((price - minPrice) / (maxPrice - minPrice)) * chartHeight;
  const candleWidth = 25;
  const gap = 20;
  const startX = 30;

  return (
    <div style={{ paddingBottom: "40px" }}>
      
      {/* CSS for Animations (Restored) */}
      <style>
        {`
          @keyframes drawCandles {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes blink {
            50% { opacity: 0; }
          }
          .candle-group {
            opacity: 0;
            animation: drawCandles 0.5s ease forwards;
          }
          .cursor-blink {
            animation: blink 1s step-end infinite;
            display: inline-block;
            width: 3px;
            height: 32px;
            background-color: var(--accent-primary);
            margin-left: 4px;
            vertical-align: middle;
          }
          @media (prefers-reduced-motion: reduce) {
            .candle-group { animation: none; opacity: 1; transform: none; }
            .cursor-blink { animation: none; display: none; }
          }
        `}
      </style>

      {/* 1. Hero Welcome Banner */}
      <div 
        className="dashboard-header-banner" 
        style={{ position: "relative", overflow: "hidden", minHeight: "240px", display: "flex", alignItems: "center" }}
      >
        
        {/* Candlestick Chart Background */}
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "60%", zIndex: 0, pointerEvents: "none" }}>
          <svg 
            viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
            preserveAspectRatio="none" 
            style={{ width: "100%", height: "100%", opacity: 0.6 }}
          >
            <defs>
              <linearGradient id="candleBgFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-secondary)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            {[50, 100, 150].map((level) => (
              <g key={level}>
                <line 
                  x1="0" y1={getY(level)} x2={svgWidth} y2={getY(level)} 
                  stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" strokeWidth="1" 
                />
                <text 
                  x={svgWidth - 5} y={getY(level) - 5} 
                  fill="rgba(255,255,255,0.2)" fontSize="10" textAnchor="end"
                >
                  ₹{level * 10}
                </text>
              </g>
            ))}

            {/* Gradient Area */}
            <path 
              d={`M${startX},${svgHeight} L${startX},${getY(candleData[0].open)} ${candleData.map((d, i) => {
                const x = startX + i * (candleWidth + gap) + candleWidth / 2;
                return `L${x},${getY(d.close)}`;
              }).join(' ')} L${startX + candleData.length * (candleWidth + gap)},${svgHeight} Z`}
              fill="url(#candleBgFill)"
            />

            {/* Candlesticks with staggered animation-delay (Restored) */}
            {candleData.map((candle, index) => {
              const isGreen = candle.close > candle.open;
              const color = isGreen ? "var(--color-positive)" : "var(--color-negative)";
              const x = startX + index * (candleWidth + gap) + candleWidth / 2;
              
              const bodyTop = isGreen ? getY(candle.close) : getY(candle.open);
              const bodyBottom = isGreen ? getY(candle.open) : getY(candle.close);
              const bodyHeight = Math.max(2, bodyBottom - bodyTop); 
              
              return (
                <g 
                  key={index} 
                  className="candle-group" 
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <line 
                    x1={x} y1={getY(candle.high)} x2={x} y2={getY(candle.low)} 
                    stroke={color} strokeWidth="1.5" 
                  />
                  <rect 
                    x={x - candleWidth / 2} y={bodyTop} 
                    width={candleWidth} height={bodyHeight} 
                    fill={color} rx="2" 
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Content (Text & Button) with Typewriter */}
        <div style={{ position: "relative", zIndex: 1, maxWidth: "60%" }}>
          
          <h1 
            aria-label={`Namaste, ${userName}!`}
            style={{ 
              fontSize: "32px", 
              marginBottom: "8px", 
              fontWeight: "700", 
              color: "var(--text-primary)",
              display: "flex", 
              alignItems: "center",
              gap: "4px",
              minHeight: "40px"
            }}
          >
            <span aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ color: "var(--text-primary)" }}>
                {displayText.split(",")[0]}
                {displayText.includes(",") && ","}
              </span>
              {displayText.includes(",") && " "}
              <span style={{ color: "var(--accent-primary)" }}>
                {displayText.split(", ")[1] || ""}
              </span>
            </span>
            
            {isTyping && <span className="cursor-blink" />}
            
            {showEmoji && (
              <span style={{ display: "inline-block", animation: "fadeInUp 0.3s ease forwards" }}>
                👋
              </span>
            )}
          </h1>

          <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "24px" }}>
            Your journey to financial freedom starts here. Practice trading with zero risk.
          </p>
          
          <button 
            onClick={() => navigate("/app/learn")} 
            className="btn glow-btn" 
            style={{ padding: "12px 24px", borderRadius: "10px", display: "flex", alignItems: "center", gap: "10px" }}
          >
            <BookOpen size={20} /> Continue Learning
          </button>
        </div>
      </div>

      {/* 2. Main Stats Cards - UNCHANGED (Keep hover effects) */}
      <div className="stat-grid">
        <div className="stat-card" style={{ borderLeftColor: "var(--accent-primary)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div style={{ padding: "10px", background: "rgba(79, 140, 255, 0.1)", color: "var(--accent-primary)", borderRadius: "10px" }}>
              <Wallet size={22} />
            </div>
            <span style={{ color: "var(--color-positive)", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
              <TrendingUp size={14} /> +4.52%
            </span>
          </div>
          <p className="stat-label">Portfolio Value</p>
          <h2 className="stat-value">{inr(totalValue)}</h2>
        </div>

        <div className="stat-card" style={{ borderLeftColor: "var(--color-positive)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div style={{ padding: "10px", background: "rgba(52, 211, 153, 0.1)", color: "var(--color-positive)", borderRadius: "10px" }}>
              <LineChart size={22} />
            </div>
            <span style={{ color: "var(--color-positive)", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
              <TrendingUp size={14} /> +4.52%
            </span>
          </div>
          <p className="stat-label">Total P&L</p>
          <h2 className="stat-value">{inr(totalPnl)}</h2>
        </div>

        <div className="stat-card" style={{ borderLeftColor: "var(--accent-secondary)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div style={{ padding: "10px", background: "rgba(56, 189, 248, 0.1)", color: "var(--accent-secondary)", borderRadius: "10px" }}>
              <Flame size={22} />
            </div>
          </div>
          <p className="stat-label">Lessons Completed</p>
          <h2 className="stat-value">{completed.length}</h2>
        </div>
      </div>

      {/* 3. Quick Actions - UNCHANGED */}
      <div className="quick-actions-grid">
        <div className="action-card" onClick={() => navigate("/app/investments")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ padding: "12px", background: "rgba(79, 140, 255, 0.1)", color: "var(--accent-primary)", borderRadius: "12px" }}>
              <Briefcase size={24} />
            </div>
            <ArrowUpRight size={18} color="var(--text-secondary)" />
          </div>
          <h3>Investments</h3>
        </div>

        <div className="action-card" onClick={() => navigate("/app/simulator")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ padding: "12px", background: "rgba(56, 189, 248, 0.1)", color: "var(--accent-secondary)", borderRadius: "12px" }}>
              <BrainCircuit size={24} />
            </div>
            <ArrowUpRight size={18} color="var(--text-secondary)" />
          </div>
          <h3>Simulator</h3>
        </div>

        <div className="action-card" onClick={() => navigate("/app/expenses")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ padding: "12px", background: "rgba(251, 113, 133, 0.1)", color: "var(--color-negative)", borderRadius: "12px" }}>
              <Wallet size={24} />
            </div>
            <ArrowUpRight size={18} color="var(--text-secondary)" />
          </div>
          <h3>Expenses</h3>
        </div>

        <div className="action-card" onClick={() => navigate("/app/calculators")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ padding: "12px", background: "rgba(52, 211, 153, 0.1)", color: "var(--color-positive)", borderRadius: "12px" }}>
              <TrendingUp size={24} />
            </div>
            <ArrowUpRight size={18} color="var(--text-secondary)" />
          </div>
          <h3>Calculators</h3>
        </div>
      </div>

      {/* 4. Bottom Section - UNCHANGED */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "24px", marginTop: "32px" }}>
        
        <div className="panel" style={{ margin: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <div>
              <h3 style={{ color: "var(--text-primary)", fontSize: "18px", fontWeight: "600" }}>Recent Trades</h3>
              <p className="muted">Your last few transactions</p>
            </div>
            {recentTrades.length > 0 && (
              <button onClick={() => navigate("/app/investments")} style={{ background: "none", border: "none", color: "var(--accent-primary)", fontSize: "14px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                View all <ArrowRight size={16} />
              </button>
            )}
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {recentTrades.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ display: "inline-flex", padding: "20px", background: "var(--bg-card-secondary)", borderRadius: "50%", color: "var(--text-secondary)", marginBottom: "16px" }}>
                  <LineChart size={40} />
                </div>
                <h4 style={{ color: "var(--text-primary)", marginBottom: "8px", fontSize: "18px" }}>No trades yet</h4>
                <p className="muted" style={{ marginBottom: "24px", maxWidth: "300px", marginInline: "auto" }}>
                  Start practicing with virtual money. Explore the market and make your first trade!
                </p>
                <button onClick={() => navigate("/app/investments")} className="btn" style={{ display: "inline-flex", gap: "8px" }}>
                  <Briefcase size={18} /> Explore Investments
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {recentTrades.map((trade) => (
                  <div key={trade.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", background: "var(--bg-card-secondary)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <div style={{ padding: "10px", background: "rgba(52, 211, 153, 0.1)", color: "var(--color-positive)", borderRadius: "8px" }}>
                        <ArrowUpRight size={18} />
                      </div>
                      <div>
                        <h4 style={{ color: "var(--text-primary)", fontSize: "15px", fontWeight: "600" }}>{trade.symbol}</h4>
                        <p className="muted" style={{ fontSize: "13px", margin: 0 }}>BUY • {trade.qty} qty @ {inr(trade.buyPrice)}</p>
                      </div>
                    </div>
                    <span style={{ color: "var(--color-positive)", fontSize: "14px", fontWeight: "600" }}>+2.1%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="panel" style={{ margin: 0 }}>
          <div style={{ marginBottom: "20px" }}>
            <h3 style={{ color: "var(--text-primary)", fontSize: "18px", fontWeight: "600" }}>Market Watch</h3>
            <p className="muted">Top movements today</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {topMovers.map((stock, i) => (
              <div key={stock.symbol} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "16px", borderBottom: "1px solid var(--border-color)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{ width: "40px", height: "40px", background: "var(--bg-card-secondary)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-primary)", fontWeight: "700", fontSize: "16px", border: "1px solid var(--border-color)" }}>
                    {stock.symbol[0]}
                  </div>
                  <div>
                    <h4 style={{ color: "var(--text-primary)", fontSize: "15px", fontWeight: "600" }}>{stock.symbol}</h4>
                    <p className="muted" style={{ fontSize: "13px", margin: 0 }}>{stock.name}</p>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ color: "var(--text-primary)", fontSize: "15px", fontWeight: "600", margin: 0 }}>{inr(stock.price)}</p>
                  <span style={{ color: i % 2 === 0 ? "var(--color-positive)" : "var(--color-negative)", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "4px" }}>
                    {i % 2 === 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {i % 2 === 0 ? "+2.1%" : "-1.2%"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}