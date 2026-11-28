import { useState } from "react";
import { sipFutureValue, compoundInterest, emi, cagr } from "../utils/calculate";
import { inr } from "../utils/format";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Calculator, TrendingUp, Home, Percent, Lightbulb } from "lucide-react";

const types = [
  { id: "SIP", label: "SIP", icon: <TrendingUp size={18} /> },
  { id: "Lumpsum", label: "Lumpsum", icon: <Calculator size={18} /> },
  { id: "EMI", label: "EMI", icon: <Home size={18} /> },
  { id: "CAGR", label: "CAGR", icon: <Percent size={18} /> }
];

export default function Calculators() {
  const [type, setType] = useState("SIP");

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Financial Calculators</h1>
        <p className="muted">Plan your investments and loans with precision.</p>
      </div>

      <div className="tabs">
        {types.map((t) => (
          <button 
            key={t.id} 
            className={`tab ${type === t.id ? "active" : ""}`} 
            onClick={() => setType(t.id)}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {type === "SIP" && <SIPCalc />}
      {type === "Lumpsum" && <LumpsumCalc />}
      {type === "EMI" && <EMICalc />}
      {type === "CAGR" && <CAGRCalc />}
    </div>
  );
}

// --- SIP Calculator ---
function SIPCalc() {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);

  const fv = sipFutureValue(monthly, years, rate);
  const invested = monthly * years * 12;
  const returns = fv - invested;

  const chartData = [];
  for (let i = 1; i <= years; i++) {
    chartData.push({
      year: `Yr ${i}`,
      invested: monthly * 12 * i,
      totalValue: sipFutureValue(monthly, i, rate)
    });
  }

  return (
    <div className="calc-layout">
      
      {/* Left Panel: Inputs */}
      <div className="panel" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Monthly Investment</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{inr(monthly)}</span>
          </div>
          <input type="range" min="500" max="100000" step="500" value={monthly} onChange={(e) => setMonthly(+e.target.value)} />
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Expected Return Rate</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{rate}%</span>
          </div>
          <input type="range" min="1" max="30" value={rate} onChange={(e) => setRate(+e.target.value)} />
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Time Period</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{years} Years</span>
          </div>
          <input type="range" min="1" max="40" value={years} onChange={(e) => setYears(+e.target.value)} />
        </div>

        <div style={{ background: "rgba(99, 102, 241, 0.1)", padding: "16px", borderRadius: "12px", border: "1px solid rgba(99,102,241,0.2)" }}>
          <p style={{ color: "#a5b4fc", fontSize: "13px", margin: 0, display: "flex", gap: "8px", alignItems: "flex-start" }}>
            <Lightbulb size={18} style={{ flexShrink: 0 }} />
            The longer you stay invested, the more you benefit from the power of compounding.
          </p>
        </div>
      </div>

      {/* Right Panel: Results & Chart */}
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        
        {/* Stat Cards */}
        <div className="calc-stat-grid">
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #64748b", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Total Invested</p>
            <h3 style={{ fontSize: "20px", color: "#f8fafc", marginTop: "8px" }}>{inr(invested)}</h3>
          </div>
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #10b981", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Est. Returns</p>
            <h3 style={{ fontSize: "20px", color: "#10b981", marginTop: "8px" }}>{inr(returns)}</h3>
          </div>
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #6366f1", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Total Value</p>
            <h3 style={{ fontSize: "20px", color: "#f8fafc", marginTop: "8px" }}>{inr(fv)}</h3>
          </div>
        </div>

        {/* Chart */}
        <div className="panel" style={{ height: "350px", margin: 0, padding: "24px 24px 10px 0" }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64748b" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="year" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" tickFormatter={(val) => `₹${val / 100000}L`} tick={{ fill: '#64748b', fontSize: 12 }} tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => inr(value)} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }} />
              <Area type="monotone" dataKey="totalValue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              <Area type="monotone" dataKey="invested" stroke="#64748b" strokeWidth={2} fillOpacity={1} fill="url(#colorInvested)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}

// --- Lumpsum Calculator ---
function LumpsumCalc() {
  const [principal, setPrincipal] = useState(100000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(12);

  const fv = compoundInterest(principal, years, rate);
  const returns = fv - principal;

  const chartData = [];
  for (let i = 1; i <= years; i++) {
    chartData.push({
      year: `Yr ${i}`,
      totalValue: compoundInterest(principal, i, rate)
    });
  }

  return (
    <div className="calc-layout">
      <div className="panel" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Total Investment</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{inr(principal)}</span>
          </div>
          <input type="range" min="10000" max="10000000" step="10000" value={principal} onChange={(e) => setPrincipal(+e.target.value)} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Expected Return Rate</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{rate}%</span>
          </div>
          <input type="range" min="1" max="30" value={rate} onChange={(e) => setRate(+e.target.value)} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Time Period</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{years} Years</span>
          </div>
          <input type="range" min="1" max="40" value={years} onChange={(e) => setYears(+e.target.value)} />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div className="calc-stat-grid">
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #64748b", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Total Invested</p>
            <h3 style={{ fontSize: "20px", color: "#f8fafc", marginTop: "8px" }}>{inr(principal)}</h3>
          </div>
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #10b981", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Est. Returns</p>
            <h3 style={{ fontSize: "20px", color: "#10b981", marginTop: "8px" }}>{inr(returns)}</h3>
          </div>
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #6366f1", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Total Value</p>
            <h3 style={{ fontSize: "20px", color: "#f8fafc", marginTop: "8px" }}>{inr(fv)}</h3>
          </div>
        </div>

        <div className="panel" style={{ height: "350px", margin: 0, padding: "24px 24px 10px 0" }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTotalLump" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="year" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" tickFormatter={(val) => `₹${val / 100000}L`} tick={{ fill: '#64748b', fontSize: 12 }} tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => inr(value)} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }} />
              <Area type="monotone" dataKey="totalValue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorTotalLump)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// --- EMI Calculator ---
function EMICalc() {
  const [loan, setLoan] = useState(2000000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(8.5);

  const monthlyEmi = emi(loan, rate, years);
  const totalAmount = monthlyEmi * years * 12;
  const totalInterest = totalAmount - loan;

  return (
    <div className="calc-layout">
      <div className="panel" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Loan Amount</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{inr(loan)}</span>
          </div>
          <input type="range" min="50000" max="10000000" step="50000" value={loan} onChange={(e) => setLoan(+e.target.value)} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Interest Rate</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{rate}%</span>
          </div>
          <input type="range" min="4" max="20" step="0.1" value={rate} onChange={(e) => setRate(+e.target.value)} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <label style={{ margin: 0, fontSize: "15px" }}>Tenure</label>
            <span style={{ color: "#6366f1", fontWeight: "700", fontSize: "16px" }}>{years} Years</span>
          </div>
          <input type="range" min="1" max="30" value={years} onChange={(e) => setYears(+e.target.value)} />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div className="calc-stat-grid">
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #ef4444", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Monthly EMI</p>
            <h3 style={{ fontSize: "20px", color: "#ef4444", marginTop: "8px" }}>{inr(monthlyEmi)}</h3>
          </div>
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #f59e0b", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Total Interest</p>
            <h3 style={{ fontSize: "20px", color: "#f59e0b", marginTop: "8px" }}>{inr(totalInterest)}</h3>
          </div>
          <div className="stat-card" style={{ padding: "20px", borderLeft: "4px solid #6366f1", margin: 0 }}>
            <p className="muted" style={{ fontSize: "13px", margin: 0 }}>Total Payment</p>
            <h3 style={{ fontSize: "20px", color: "#f8fafc", marginTop: "8px" }}>{inr(totalAmount)}</h3>
          </div>
        </div>

        <div className="panel" style={{ height: "350px", margin: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "10px" }}>
           <h2 style={{ color: "#f8fafc", fontSize: "48px", fontWeight: "700", margin: 0 }}>{inr(monthlyEmi)}</h2>
           <p className="muted">You will pay this amount every month for {years} years.</p>
        </div>
      </div>
    </div>
  );
}

// --- CAGR Calculator ---
function CAGRCalc() {
  const [start, setStart] = useState(100000);
  const [end, setEnd] = useState(250000);
  const [years, setYears] = useState(5);

  const result = cagr(start, end, years);

  return (
    <div className="calc-layout">
      <div className="panel" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px" }}>
        <div>
          <label>Initial Investment (₹)</label>
          <input type="number" value={start} onChange={(e) => setStart(+e.target.value)} />
        </div>
        <div>
          <label>Final Value (₹)</label>
          <input type="number" value={end} onChange={(e) => setEnd(+e.target.value)} />
        </div>
        <div>
          <label>Duration (Years)</label>
          <input type="number" value={years} onChange={(e) => setYears(+e.target.value)} />
        </div>
      </div>

      <div className="panel" style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px", background: "linear-gradient(135deg, rgba(16,185,129,0.1), rgba(15,23,42,1))", borderColor: "#10b981" }}>
          <p className="muted" style={{ fontSize: "16px" }}>Compound Annual Growth Rate</p>
          <h1 style={{ color: "#10b981", fontSize: "64px", fontWeight: "800", margin: 0 }}>{result.toFixed(2)}%</h1>
          <p className="muted" style={{ textAlign: "center", maxWidth: "80%" }}>This means your investment grew at an average rate of {result.toFixed(2)}% per year.</p>
      </div>
    </div>
  );
} 