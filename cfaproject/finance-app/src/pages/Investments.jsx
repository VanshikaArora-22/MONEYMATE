import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { stocksList, mfList } from "../data/stocks";
import { fetchCryptoPrices } from "../utils/api";
import { inr } from "../utils/format";
import { 
  TrendingUp, TrendingDown, Wallet, Search, 
  BrainCircuit, ArrowLeft, Lightbulb, Activity
} from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const cryptoNames = { bitcoin: "Bitcoin", ethereum: "Ethereum", solana: "Solana", ripple: "XRP", cardano: "Cardano" };
const cryptoSymbols = { bitcoin: "BTC", ethereum: "ETH", solana: "SOL", ripple: "XRP", cardano: "ADA" };

export default function Investments() {
  const { virtualCash, portfolio, buyVirtual, sellVirtual } = useApp();
  const { setToastMsg } = useOutletContext(); 
  
  const safePortfolio = Array.isArray(portfolio) ? portfolio : [];

  // View State
  const [selectedAsset, setSelectedAsset] = useState(null); // Agar null hai, toh list dikhegi. Agar object hai, toh graph dikhega.

  // List State
  const [activeTab, setActiveTab] = useState("stocks");
  const [search, setSearch] = useState("");
  
  const [liveStocks, setLiveStocks] = useState(stocksList);
  const [cryptoData, setCryptoData] = useState([]);
  const [cryptoLoading, setCryptoLoading] = useState(true);

  // Live Data Fetching
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStocks(prev => prev.map(stock => {
        const change = (Math.random() - 0.48) * 0.01; 
        const newPrice = stock.price * (1 + change);
        return { ...stock, price: +newPrice.toFixed(2), isUp: change > 0 };
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function loadCrypto() {
      try {
        const data = await fetchCryptoPrices();
        const formatted = Object.entries(data).map(([id, val]) => ({
          id, symbol: cryptoSymbols[id], name: cryptoNames[id], price: val.inr, change: val.inr_24h_change,
        }));
        setCryptoData(formatted);
        setCryptoLoading(false);
      } catch (error) {
        console.error("Crypto fetch error:", error);
        setCryptoLoading(false);
      }
    }
    loadCrypto();
    const interval = setInterval(loadCrypto, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleBuy = (item, qty, price) => {
    const success = buyVirtual(item, qty, price);
    if (success) setToastMsg(`✅ Bought ${qty} shares of ${item.name}!`);
    else setToastMsg(`❌ Not enough virtual cash!`);
  };

  const handleSell = (id, price, symbol) => {
    sellVirtual(id, price);
    setToastMsg(`💰 Sold ${symbol} successfully!`);
  };

  // --------------------------------------------------------
  // VIEW 2: TRADING TERMINAL (Graph + AI Mentor)
  // --------------------------------------------------------
  if (selectedAsset) {
    return (
      <TradingTerminal 
        asset={selectedAsset} 
        onBack={() => setSelectedAsset(null)} 
        virtualCash={virtualCash}
        onBuy={handleBuy}
        portfolio={safePortfolio}
        onSell={handleSell}
      />
    );
  }

  // --------------------------------------------------------
  // VIEW 1: MARKET LIST
  // --------------------------------------------------------
  const filteredStocks = liveStocks.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.symbol.toLowerCase().includes(search.toLowerCase()));
  const filteredMF = mfList.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
  const filteredCrypto = cryptoData.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
        <div>
          <h1 className="page-title">Investments</h1>
          <p className="muted">Click on any asset to view its live graph and trade.</p>
        </div>
        
        <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(16, 185, 129, 0.1)", padding: "12px 24px", borderRadius: "12px", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
          <Wallet size={24} color="#10b981" />
          <div>
            <p style={{ fontSize: "12px", color: "#94a3b8", fontWeight: "600" }}>AVAILABLE CASH</p>
            <h2 style={{ fontSize: "20px", color: "#10b981", fontWeight: "700" }}>{inr(virtualCash)}</h2>
          </div>
        </div>
      </div>

      <div className="panel" style={{ background: "rgba(99,102,241,0.1)", borderColor: "#6366f1", display: "flex", gap: "12px", alignItems: "flex-start", padding: "16px", marginBottom: "24px" }}>
        <Lightbulb size={24} color="#818cf8" style={{ flexShrink: 0 }} />
        <div>
          <h4 style={{ color: "#f8fafc", marginBottom: "4px" }}>Learning Tip</h4>
          <p className="muted" style={{ fontSize: "13px", margin: 0 }}>
            Click on any company name to open its live chart, get AI mentor advice, and practice trading.
          </p>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "16px" }}>
        <div className="tabs">
          <button className={`tab ${activeTab === "stocks" ? "active" : ""}`} onClick={() => setActiveTab("stocks")}>Stocks</button>
          <button className={`tab ${activeTab === "mf" ? "active" : ""}`} onClick={() => setActiveTab("mf")}>Mutual Funds</button>
          <button className={`tab ${activeTab === "crypto" ? "active" : ""}`} onClick={() => setActiveTab("crypto")}>Crypto</button>
        </div>

        <div style={{ position: "relative", width: "300px" }}>
          <Search size={18} color="#64748b" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
          <input type="text" placeholder="Search assets..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: "40px" }} />
        </div>
      </div>

      <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
        <table className="table">
          <thead>
            <tr><th>Asset</th><th>Price</th><th>24h Change</th><th style={{ textAlign: "right" }}>Action</th></tr>
          </thead>
          <tbody>
            {activeTab === "stocks" && filteredStocks.map((stock) => (
              <MarketRow key={stock.symbol} asset={stock} onSelect={() => setSelectedAsset({ ...stock, type: "stock" })} type="stock" />
            ))}
            {activeTab === "mf" && filteredMF.map((mf) => (
              <MarketRow key={mf.code} asset={mf} onSelect={() => setSelectedAsset({ ...mf, type: "mf", symbol: mf.code, price: mf.nav })} type="mf" />
            ))}
            {activeTab === "crypto" && cryptoLoading && <tr><td colSpan="4" style={{ textAlign: "center", padding: "30px" }}>Loading crypto...</td></tr>}
            {activeTab === "crypto" && !cryptoLoading && filteredCrypto.map((crypto) => (
              <MarketRow key={crypto.id} asset={crypto} onSelect={() => setSelectedAsset({ ...crypto, type: "crypto" })} type="crypto" />
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: "20px", color: "#f8fafc", marginTop: "40px", marginBottom: "16px" }}>Your Portfolio</h2>
      <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
        {safePortfolio.length === 0 ? (
          <p className="muted" style={{ padding: "30px", textAlign: "center" }}>You don't own any assets yet. Click on a stock above to start trading!</p>
        ) : (
          <table className="table">
            <thead>
              <tr><th>Asset</th><th>Qty</th><th>Buy Price</th><th>Current Price</th><th>Total Value</th><th>P&L</th><th style={{ textAlign: "right" }}>Action</th></tr>
            </thead>
            <tbody>
              {safePortfolio.map((item) => {
                let currentPrice = item.buyPrice;
                if (item.symbol.length <= 4 && !item.symbol.includes("NIFTY")) {
                  const liveCrypto = cryptoData.find(c => c.symbol === item.symbol);
                  if (liveCrypto) currentPrice = liveCrypto.price;
                } else if (item.symbol === "NIFTY50" || item.symbol === "MIDCAP" || item.symbol === "SMALLCAP" || item.symbol === "DEBT" || item.symbol === "GOLD") {
                   currentPrice = mfList.find(m => m.code === item.symbol)?.nav || item.buyPrice;
                } else {
                  const liveStock = liveStocks.find(s => s.symbol === item.symbol);
                  if (liveStock) currentPrice = liveStock.price;
                }

                const totalValue = item.qty * currentPrice;
                const investedValue = item.qty * item.buyPrice;
                const pnl = totalValue - investedValue;
                const pnlPercent = (pnl / investedValue) * 100;

                return (
                  <tr key={item.id}>
                    <td><div style={{ fontWeight: "600", color: "#f8fafc" }}>{item.name}</div><div style={{ fontSize: "12px", color: "#64748b" }}>{item.symbol}</div></td>
                    <td>{item.qty}</td><td>{inr(item.buyPrice)}</td><td>{inr(currentPrice)}</td><td style={{ fontWeight: "600" }}>{inr(totalValue)}</td>
                    <td><span style={{ color: pnl >= 0 ? "#10b981" : "#ef4444", fontWeight: "600" }}>{pnl >= 0 ? "+" : ""}{inr(pnl)} ({pnlPercent.toFixed(2)}%)</span></td>
                    <td style={{ textAlign: "right" }}>
                      <button onClick={() => handleSell(item.id, currentPrice, item.symbol)} className="btn small" style={{ background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", border: "1px solid rgba(239, 68, 68, 0.2)" }}>Sell</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// Row Component
function MarketRow({ asset, onSelect, type }) {
  return (
    <tr onClick={onSelect} style={{ cursor: "pointer" }} className="hover-row">
      <td>
        <div style={{ fontWeight: "600", color: "#f8fafc", display: "flex", alignItems: "center", gap: "8px" }}>
          {asset.name} <Activity size={14} color="#6366f1" />
        </div>
        <div style={{ fontSize: "12px", color: "#64748b" }}>{asset.symbol || asset.code} {asset.sector ? `• ${asset.sector}` : ""}</div>
      </td>
      <td style={{ fontWeight: "600" }}>{inr(asset.price || asset.nav)}</td>
      <td>
        {type === "crypto" ? (
          <span style={{ color: asset.change >= 0 ? "#10b981" : "#ef4444", fontWeight: "600" }}>
            {asset.change >= 0 ? "+" : ""}{asset.change?.toFixed(2)}%
          </span>
        ) : (
          <span style={{ color: asset.isUp ? "#10b981" : "#ef4444" }}>
             {asset.isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          </span>
        )}
      </td>
      <td style={{ textAlign: "right", color: "#6366f1", fontWeight: "600" }}>
        View Chart &rarr;
      </td>
    </tr>
  );
}

// --------------------------------------------------------
// TRADING TERMINAL COMPONENT (Inner Component)
// --------------------------------------------------------
function TradingTerminal({ asset, onBack, virtualCash, onBuy, portfolio, onSell }) {
  const [chartData, setChartData] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(asset.price || asset.nav || 1000);
  const [mentorMessage, setMentorMessage] = useState("Analyzing chart...");
  const [mentorMood, setMentorMood] = useState("neutral");
  const [qty, setQty] = useState(1);

  // Initialize graph based on the stock's base price
  useEffect(() => {
    const initialData = [];
    let p = currentPrice;
    for (let i = 30; i >= 0; i--) {
      initialData.push({ time: i, price: p });
    }
    setChartData(initialData);
  }, []);

  // Live Chart Animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice((prevPrice) => {
        const change = (Math.random() - 0.49) * (prevPrice * 0.01); 
        let newPrice = prevPrice + change;
        if (newPrice < prevPrice * 0.5) newPrice = prevPrice * 0.5; 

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

  // AI Mentor Logic
  const analyzeMarket = (current, prev) => {
    const difference = current - prev;
    if (difference < -(prev * 0.005)) {
      setMentorMood("happy");
      setMentorMessage(`📉 ${asset.name} just dropped! Panic mat karo. If the company is good, this is a great time to buy more units.`);
    } else if (difference > (prev * 0.005)) {
      setMentorMood("warning");
      setMentorMessage(`📈 ${asset.name} is rising fast. Avoid FOMO (Fear of Missing Out). If you have profits, consider booking partial profits.`);
    } else {
      setMentorMood("neutral");
      setMentorMessage(`⏳ ${asset.name} is moving sideways. A perfect time to hold or start a small SIP.`);
    }
  };

  const handleTrade = (type) => {
    if (type === "BUY") {
      onBuy({ symbol: asset.symbol || asset.code, name: asset.name }, qty, currentPrice);
    } else {
      // Find holding to sell
      const holding = portfolio.find(p => p.symbol === (asset.symbol || asset.code));
      if (holding) {
        onSell(holding.id, currentPrice, asset.symbol || asset.code);
      }
    }
  };

  const myHolding = portfolio.find(p => p.symbol === (asset.symbol || asset.code));
  const holdingQty = myHolding ? myHolding.qty : 0;

  return (
    <div>
      <button onClick={onBack} className="btn small" style={{ marginBottom: "20px", background: "transparent", border: "1px solid #334155" }}>
        <ArrowLeft size={16} style={{ marginRight: "8px" }} /> Back to Market
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
        
        {/* Left: Graph */}
        <div className="panel" style={{ padding: "24px 24px 0 24px", margin: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div>
              <h2 style={{ fontSize: "24px", fontWeight: "700", color: "#f8fafc" }}>{asset.name}</h2>
              <h1 style={{ fontSize: "32px", fontWeight: "700", color: currentPrice >= asset.price ? "#10b981" : "#ef4444", marginTop: "8px" }}>
                {inr(currentPrice)}
              </h1>
            </div>
            <div style={{ textAlign: "right" }}>
              <p className="muted">Your Holdings</p>
              <h3 style={{ color: "#f8fafc", fontSize: "18px" }}>{holdingQty} units</h3>
            </div>
          </div>

          <div style={{ height: "300px", marginLeft: "-20px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="time" hide />
                <YAxis domain={['auto', 'auto']} hide />
                <Tooltip formatter={(value) => [inr(value), "Price"]} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }} />
                <Line type="monotone" dataKey="price" stroke={currentPrice >= asset.price ? "#10b981" : "#ef4444"} strokeWidth={3} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Trade & AI Mentor */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* Trading Box */}
          <div className="panel" style={{ margin: 0 }}>
            <h3 style={{ marginBottom: "20px", color: "#f8fafc" }}>Execute Trade</h3>
            <div className="form-row">
              <div style={{ flex: 1 }}>
                <label>Quantity</label>
                <input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", flex: 1 }}>
                <button onClick={() => handleTrade("BUY")} className="btn glow-btn" style={{ flex: 1, background: "rgba(16, 185, 129, 0.2)", color: "#10b981", border: "1px solid #10b981" }}>BUY</button>
                <button onClick={() => handleTrade("SELL")} className="btn" style={{ flex: 1, background: "rgba(239, 68, 68, 0.2)", color: "#ef4444", border: "1px solid #ef4444" }}>SELL</button>
              </div>
            </div>
            <p className="muted" style={{ fontSize: "12px", marginTop: "12px" }}>Available Cash: {inr(virtualCash)}</p>
          </div>

          {/* AI Mentor */}
          <div className="panel" style={{ margin: 0, flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", borderBottom: "1px solid #1e293b", paddingBottom: "16px" }}>
              <div style={{ padding: "10px", background: "rgba(168, 85, 247, 0.2)", color: "#a855f7", borderRadius: "50%" }}><BrainCircuit size={24} /></div>
              <div><h3 style={{ color: "#f8fafc", margin: 0 }}>AI Mentor</h3><p className="muted" style={{ margin: 0 }}>Live Guidance</p></div>
            </div>
            <div style={{ background: mentorMood === "happy" ? "rgba(16, 185, 129, 0.1)" : mentorMood === "warning" ? "rgba(239, 68, 68, 0.1)" : "#1e293b", border: `1px solid ${mentorMood === "happy" ? "#10b981" : mentorMood === "warning" ? "#ef4444" : "#334155"}`, padding: "20px", borderRadius: "12px" }}>
              <p style={{ color: "#f8fafc", lineHeight: "1.6", fontSize: "14px" }}>"{mentorMessage}"</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}