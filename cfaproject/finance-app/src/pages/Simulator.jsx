import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { inr } from "../utils/format";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, BrainCircuit } from "lucide-react";
import { useOutletContext } from "react-router-dom"; // Import for Toast

export default function Simulator() {
  const { virtualCash, setVirtualCash, portfolio, setPortfolio } = useApp();
  const { setToastMsg } = useOutletContext(); // Get Toast function
  
  const [chartData, setChartData] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(1000); 
  const [mentorMessage, setMentorMessage] = useState("Welcome! I am your AI Mentor. Let's watch the market. Never put all your money at once.");
  const [mentorMood, setMentorMood] = useState("neutral"); 
  
  const [qty, setQty] = useState(10);
  const [sipAmount, setSipAmount] = useState(5000);
  
  const basePrice = 1000; 

  useEffect(() => {
    const initialData = [];
    let price = 1000;
    for (let i = 30; i >= 0; i--) initialData.push({ time: i, price });
    setChartData(initialData);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice((prevPrice) => {
        const change = (Math.random() - 0.49) * 15; 
        let newPrice = prevPrice + change;
        if (newPrice < 500) newPrice = 500; 
        if (newPrice > 2000) newPrice = 2000; 

        setChartData((prevData) => {
          const newData = [...prevData.slice(1), { time: Date.now(), price: newPrice }];
          analyzeMarket(newPrice, prevPrice);
          return newData;
        });
        return newPrice;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const analyzeMarket = (current, prev) => {
    const difference = current - prev;
    if (difference < -5) {
      setMentorMood("happy");
      setMentorMessage("📉 Market just dropped sharply! Don't panic and sell. This is actually a great time to buy more units via SIP or manual buy. Remember: 'Buy when there is blood on the streets'.");
    } else if (difference > 5) {
      setMentorMood("warning");
      setMentorMessage("📈 Price is rising too fast. Avoid FOMO (Fear of Missing Out). If you have profits, consider booking partial profits. Don't buy at the top!");
    } else {
      if (current < basePrice * 0.9) {
        setMentorMood("neutral");
        setMentorMessage("📊 The market is slightly undervalued right now. It's a good time to start accumulating for the long term.");
      } else if (current > basePrice * 1.1) {
        setMentorMood("warning");
        setMentorMessage("📊 The market is looking expensive. Just hold your current investments and wait for a dip.");
      } else {
        setMentorMood("neutral");
        setMentorMessage("⏳ Market is moving sideways. A perfect time to stick to your regular SIP and not do anything drastic.");
      }
    }
  };

  const handleBuy = () => {
    const cost = qty * currentPrice;
    if (cost > virtualCash) {
      setToastMsg("❌ Insufficient virtual cash!");
      return;
    }
    setVirtualCash((prev) => prev - cost);
    setPortfolio((prev) => [...prev, { id: Date.now(), symbol: "NIFTY SIM", name: "Simulated Index", qty: qty, buyPrice: currentPrice, date: new Date().toISOString() }]);
    setToastMsg(`✅ Bought ${qty} units of NIFTY SIM!`);
  };

  const handleSell = () => {
    const holding = portfolio.find(p => p.symbol === "NIFTY SIM");
    if (!holding || holding.qty < qty) {
      setToastMsg("❌ You don't have enough units to sell!");
      return;
    }

    const revenue = qty * currentPrice;
    setVirtualCash((prev) => prev + revenue);
    setPortfolio((prev) => prev.map(p => p.symbol === "NIFTY SIM" ? { ...p, qty: p.qty - qty } : p).filter(p => p.qty > 0));
    setToastMsg(`💰 Sold ${qty} units of NIFTY SIM!`);
  };

  const executeSIP = () => {
    if (sipAmount > virtualCash) {
      setToastMsg("❌ Not enough cash for SIP!");
      return;
    }
    const unitsBought = sipAmount / currentPrice;
    setVirtualCash((prev) => prev - sipAmount);
    setPortfolio((prev) => [...prev, { id: Date.now(), symbol: "NIFTY SIM", name: "Simulated Index", qty: unitsBought, buyPrice: currentPrice, date: new Date().toISOString() }]);
    setMentorMood("happy");
    setMentorMessage(`✅ SIP Executed! You bought ${unitsBought.toFixed(2)} units. SIPs average out your cost and remove the stress of timing the market.`);
    setToastMsg(`📈 SIP of ${inr(sipAmount)} successful!`);
  };

  const totalHoldings = portfolio.filter(p => p.symbol === "NIFTY SIM").reduce((acc, curr) => acc + curr.qty, 0);
  const totalValue = totalHoldings * currentPrice;

  return (
    <div>
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "20px" }}>
        <div>
          <h1 className="page-title">Virtual Trading Terminal 📈</h1>
          <p className="muted">Practice real trading with virtual money and an AI mentor.</p>
        </div>
        <div style={{ display: "flex", gap: "16px" }}>
          <div style={{ background: "rgba(16, 185, 129, 0.1)", padding: "12px 24px", borderRadius: "12px", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
            <p style={{ fontSize: "12px", color: "#94a3b8", fontWeight: "600" }}>CASH</p>
            <h2 style={{ fontSize: "20px", color: "#10b981", fontWeight: "700" }}>{inr(virtualCash)}</h2>
          </div>
          <div style={{ background: "rgba(99, 102, 241, 0.1)", padding: "12px 24px", borderRadius: "12px", border: "1px solid rgba(99, 102, 241, 0.2)" }}>
            <p style={{ fontSize: "12px", color: "#94a3b8", fontWeight: "600" }}>HOLDINGS VALUE</p>
            <h2 style={{ fontSize: "20px", color: "#6366f1", fontWeight: "700" }}>{inr(totalValue)}</h2>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
        
        {/* Left Side: Graph & Trading */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* Live Graph Panel */}
          <div className="panel" style={{ padding: "24px 24px 0 24px", margin: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div>
                <h2 style={{ fontSize: "24px", fontWeight: "700", color: "#f8fafc", display: "flex", alignItems: "center", gap: "10px" }}>NIFTY SIM <span style={{ fontSize: "12px", background: "#1e293b", padding: "4px 8px", borderRadius: "6px", color: "#cbd5e1" }}>Virtual Index</span></h2>
                <h1 style={{ fontSize: "32px", fontWeight: "700", color: currentPrice >= 1000 ? "#10b981" : "#ef4444", marginTop: "8px" }}>
                  ₹{currentPrice.toFixed(2)}
                  <span style={{ fontSize: "14px", marginLeft: "10px", fontWeight: "500" }}>{currentPrice >= 1000 ? <TrendingUp size={16} /> : <TrendingDown size={16} />} {((currentPrice - 1000) / 1000 * 100).toFixed(2)}%</span>
                </h1>
              </div>
              <div style={{ textAlign: "right" }}><p className="muted">Your Holdings</p><h3 style={{ color: "#f8fafc", fontSize: "18px" }}>{totalHoldings.toFixed(2)} units</h3></div>
            </div>

            <div style={{ height: "300px", marginLeft: "-20px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="time" hide /><YAxis domain={['auto', 'auto']} hide />
                  <Tooltip formatter={(value) => [`₹${value.toFixed(2)}`, "Price"]} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }} />
                  <Line type="monotone" dataKey="price" stroke={currentPrice >= 1000 ? "#10b981" : "#ef4444"} strokeWidth={3} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Trading Controls */}
          <div className="panel" style={{ margin: 0 }}>
            <h3 style={{ marginBottom: "20px", color: "#f8fafc" }}>Execute Trade</h3>
            <div className="form-row">
              <div style={{ flex: 1 }}><label>Quantity</label><input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value))} /></div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", flex: 1 }}>
                <button onClick={handleBuy} className="btn glow-btn" style={{ flex: 1, background: "rgba(16, 185, 129, 0.2)", color: "#10b981", border: "1px solid #10b981" }}>BUY</button>
                <button onClick={handleSell} className="btn" style={{ flex: 1, background: "rgba(239, 68, 68, 0.2)", color: "#ef4444", border: "1px solid #ef4444" }}>SELL</button>
              </div>
            </div>

            <hr style={{ borderColor: "#1e293b", margin: "24px 0" }} />

            <div style={{ display: "flex", gap: "16px", alignItems: "flex-end" }}>
              <div style={{ flex: 1 }}><label>SIP Amount (Monthly Investment)</label><input type="number" value={sipAmount} onChange={(e) => setSipAmount(Number(e.target.value))} /></div>
              <button onClick={executeSIP} className="btn" style={{ background: "#4338ca", padding: "14px 24px" }}>Start SIP</button>
            </div>
            <p className="muted" style={{ marginTop: "12px" }}>SIP automatically buys units at the current price, averaging out your cost over time.</p>
          </div>
        </div>

        {/* Right Side: AI Mentor */}
        <div className="panel" style={{ margin: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", borderBottom: "1px solid #1e293b", paddingBottom: "16px" }}>
            <div style={{ padding: "10px", background: "rgba(168, 85, 247, 0.2)", color: "#a855f7", borderRadius: "50%" }}><BrainCircuit size={24} /></div>
            <div><h3 style={{ color: "#f8fafc", margin: 0 }}>AI Mentor</h3><p className="muted" style={{ margin: 0 }}>Live Market Guidance</p></div>
          </div>

          <div style={{ background: mentorMood === "happy" ? "rgba(16, 185, 129, 0.1)" : mentorMood === "warning" ? "rgba(239, 68, 68, 0.1)" : "#1e293b", border: `1px solid ${mentorMood === "happy" ? "#10b981" : mentorMood === "warning" ? "#ef4444" : "#334155"}`, padding: "20px", borderRadius: "12px", flex: 1 }}>
            <p style={{ color: "#f8fafc", lineHeight: "1.6", fontSize: "15px" }}>"{mentorMessage}"</p>
          </div>

          <div style={{ marginTop: "24px", background: "#0f172a", padding: "16px", borderRadius: "12px", border: "1px dashed #334155" }}>
            <h4 style={{ color: "#94a3b8", fontSize: "12px", textTransform: "uppercase", marginBottom: "8px" }}>Pro Tip</h4>
            <p style={{ color: "#64748b", fontSize: "13px", lineHeight: "1.5" }}>Never invest all your cash at once. Keep at least 30% cash ready to buy when the market crashes.</p>
          </div>
        </div>

      </div>
    </div>
  );
}