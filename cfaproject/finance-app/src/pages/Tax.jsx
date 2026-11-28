import { useState } from "react";
import { inr } from "../utils/format";
import { deductionsInfo } from "../data/taxSlabs";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Landmark, ShieldCheck, BookOpen, Calculator, HelpCircle, CheckCircle2, ExternalLink } from "lucide-react";

// --- Tax Calculation Logic ---
function calculateTax(income, deductions, regime) {
  let taxableIncome = income;
  
  if (regime === "old") {
    taxableIncome = Math.max(0, income - deductions - 50000); 
  } else {
    taxableIncome = Math.max(0, income - 50000);
  }

  let baseTax = 0;
  
  if (regime === "new") {
    if (taxableIncome <= 300000) baseTax = 0;
    else if (taxableIncome <= 700000) baseTax = (taxableIncome - 300000) * 0.05;
    else if (taxableIncome <= 1000000) baseTax = 20000 + (taxableIncome - 700000) * 0.10;
    else if (taxableIncome <= 1200000) baseTax = 50000 + (taxableIncome - 1000000) * 0.15;
    else if (taxableIncome <= 1500000) baseTax = 80000 + (taxableIncome - 1200000) * 0.20;
    else baseTax = 140000 + (taxableIncome - 1500000) * 0.30;
    if (taxableIncome <= 700000) baseTax = 0; // Rebate 87A
  } else {
    if (taxableIncome <= 250000) baseTax = 0;
    else if (taxableIncome <= 500000) baseTax = (taxableIncome - 250000) * 0.05;
    else if (taxableIncome <= 1000000) baseTax = 12500 + (taxableIncome - 500000) * 0.20;
    else baseTax = 112500 + (taxableIncome - 1000000) * 0.30;
    if (taxableIncome <= 500000) baseTax = 0; // Rebate 87A
  }
  
  const cess = baseTax * 0.04;
  const totalTax = baseTax + cess;
  
  return { taxableIncome, baseTax, cess, totalTax: Math.round(totalTax) };
}

export default function Taxation() {
  const [activeTab, setActiveTab] = useState("learn");

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Taxation</h1>
        <p className="muted">Understand how taxes work and calculate your liability.</p>
      </div>

      <div className="tabs">
        <button className={`tab ${activeTab === "learn" ? "active" : ""}`} onClick={() => setActiveTab("learn")} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <BookOpen size={18} /> Learn Taxation
        </button>
        <button className={`tab ${activeTab === "calculator" ? "active" : ""}`} onClick={() => setActiveTab("calculator")} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Calculator size={18} /> Tax Estimator
        </button>
      </div>

      {activeTab === "learn" && <LearnTaxation />}
      {activeTab === "calculator" && <TaxCalculator />}
    </div>
  );
}

// ==========================================
// 1. LEARN TAXATION (Deep Dive & External Links)
// ==========================================
function LearnTaxation() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* What is Tax? */}
      <div className="panel" style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(15,23,42,1))", borderColor: "#6366f1" }}>
        <h2 style={{ color: "#f8fafc", marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
          <Landmark color="#6366f1" /> Taxation for Beginners (101)
        </h2>
        <p style={{ color: "#cbd5e1", lineHeight: "1.7", fontSize: "15px", marginBottom: "12px" }}>
          A tax is a compulsory contribution to state revenue, levied by the government on workers' income and business profits. 
          Simply put: <strong>It is the money you pay to the government from what you earn</strong>, which they use to build roads, hospitals, schools, and defend the country.
        </p>
        <p style={{ color: "#cbd5e1", lineHeight: "1.7", fontSize: "15px" }}>
          In India, income tax is governed by the <strong>Income Tax Act, 1961</strong>. The tax year runs from April 1st to March 31st.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* The Slab System Explained */}
        <div className="panel">
          <h3 style={{ color: "#f8fafc", marginBottom: "16px" }}>The "Slab System" Demystified</h3>
          <p className="muted" style={{ lineHeight: "1.6", marginBottom: "16px" }}>
            A common myth is: <em>"If my salary is ₹10 Lakhs and I fall in the 20% tax bracket, I have to pay ₹2 Lakhs tax."</em> <br/>
            <strong style={{ color: "#ef4444" }}>This is completely WRONG.</strong>
          </p>
          <p style={{ color: "#cbd5e1", fontSize: "14px", marginBottom: "16px", lineHeight: "1.6" }}>
            India uses a progressive slab system. Your income is split into parts. You pay 0% on the first part, 5% on the next, and so on. 
            <strong> Example for 10 Lakh Salary (New Regime):</strong>
          </p>
          
          <div style={{ background: "#1e293b", borderRadius: "10px", padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #334155", paddingBottom: "8px", marginBottom: "8px", fontSize: "14px" }}>
              <span style={{ color: "#94a3b8" }}>First ₹3,00,000</span>
              <span style={{ color: "#10b981" }}>0% (₹0 Tax)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #334155", paddingBottom: "8px", marginBottom: "8px", fontSize: "14px" }}>
              <span style={{ color: "#94a3b8" }}>Next ₹3,00,000 (3L to 6L)</span>
              <span style={{ color: "#f8fafc" }}>5% (₹15,000 Tax)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #334155", paddingBottom: "8px", marginBottom: "8px", fontSize: "14px" }}>
              <span style={{ color: "#94a3b8" }}>Next ₹3,00,000 (6L to 9L)</span>
              <span style={{ color: "#f8fafc" }}>10% (₹30,000 Tax)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
              <span style={{ color: "#94a3b8" }}>Remaining ₹1,00,000 (9L to 10L)</span>
              <span style={{ color: "#f8fafc" }}>15% (₹15,000 Tax)</span>
            </div>
            <div style={{ borderTop: "1px solid #334155", marginTop: "12px", paddingTop: "12px", display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#f8fafc", fontWeight: "bold" }}>Total Tax (approx)</span>
              <span style={{ color: "#6366f1", fontWeight: "bold" }}>₹60,000 + Cess</span>
            </div>
          </div>
        </div>

        {/* Old vs New Regime */}
        <div className="panel">
          <h3 style={{ color: "#f8fafc", marginBottom: "16px" }}>Old Regime vs New Regime</h3>
          <div style={{ marginBottom: "16px", padding: "16px", background: "#1e293b", borderRadius: "10px", borderLeft: "4px solid #f59e0b" }}>
            <h4 style={{ color: "#f59e0b", marginBottom: "8px" }}>Old Regime (With Deductions)</h4>
            <p className="muted" style={{ lineHeight: "1.6" }}>
              Higher tax rates, but you can claim deductions. If you invest in 80C (PPF, ELSS, LIC), pay house rent (HRA), or have a home loan, you can reduce your taxable income significantly. Good for those who invest heavily.
            </p>
          </div>
          <div style={{ padding: "16px", background: "#1e293b", borderRadius: "10px", borderLeft: "4px solid #6366f1" }}>
            <h4 style={{ color: "#818cf8", marginBottom: "8px" }}>New Regime (Default)</h4>
            <p className="muted" style={{ lineHeight: "1.6" }}>
              Lower tax rates, but you cannot claim most deductions (except standard deduction of ₹50k). Good for those who don't have many investments and want a simpler tax structure.
            </p>
          </div>
        </div>
      </div>

      {/* External Resources */}
      <div className="panel" style={{ background: "#0b1120", borderColor: "#3b82f6" }}>
        <h3 style={{ color: "#f8fafc", marginBottom: "16px" }}>Top Resources to Master Taxation</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px" }}>
          <a href="https://cleartax.in/s/income-tax" target="_blank" rel="noreferrer" className="action-card" style={{ textDecoration: "none" }}>
            <div>
              <h4 style={{ color: "#3b82f6", display: "flex", alignItems: "center", gap: "8px" }}>ClearTax <ExternalLink size={14} /></h4>
              <p className="muted" style={{ marginTop: "8px" }}>India's leading tax filing platform. Best for understanding forms and rules.</p>
            </div>
          </a>
          <a href="https://zerodha.com/varsity/module/personal-finance/" target="_blank" rel="noreferrer" className="action-card" style={{ textDecoration: "none" }}>
            <div>
              <h4 style={{ color: "#10b981", display: "flex", alignItems: "center", gap: "8px" }}>Zerodha Varsity <ExternalLink size={14} /></h4>
              <p className="muted" style={{ marginTop: "8px" }}>Excellent free module on Personal Finance and Taxation for beginners.</p>
            </div>
          </a>
          <a href="https://www.incometax.gov.in/iec/foportal/" target="_blank" rel="noreferrer" className="action-card" style={{ textDecoration: "none" }}>
            <div>
              <h4 style={{ color: "#f59e0b", display: "flex", alignItems: "center", gap: "8px" }}>Income Tax Portal <ExternalLink size={14} /></h4>
              <p className="muted" style={{ marginTop: "8px" }}>The official government website to check the latest rules and file returns.</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. TAX CALCULATOR (With Smart Auto-Estimate)
// ==========================================
function TaxCalculator() {
  const [income, setIncome] = useState(1000000); // Default 10 Lakh
  const [deductions, setDeductions] = useState(150000); 

  const oldTaxData = calculateTax(income, deductions, "old");
  const newTaxData = calculateTax(income, 0, "new"); 

  const isOldBetter = oldTaxData.totalTax < newTaxData.totalTax;
  const savings = Math.abs(oldTaxData.totalTax - newTaxData.totalTax);
  const betterRegime = isOldBetter ? oldTaxData : newTaxData;

  const pieData = [
    { name: "Take Home", value: income - betterRegime.totalTax, fill: "#10b981" },
    { name: "Total Tax", value: betterRegime.totalTax, fill: "#ef4444" }
  ];

  // --- Smart Auto-Estimate Logic ---
  const handleAutoEstimate = () => {
    let estimatedDeduction = 0;
    if (income >= 500000) {
      // Assume user invests in 80C (PPF/EPF) up to 1.5L
      estimatedDeduction += 150000;
    }
    if (income >= 1000000) {
      // Assume user has Health Insurance (80D) up to 25k
      estimatedDeduction += 25000;
    }
    setDeductions(estimatedDeduction);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Top Banner: Best Regime */}
      <div className="panel" style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.1), rgba(15,23,42,1))", borderColor: "#10b981", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ padding: "16px", background: "rgba(16, 185, 129, 0.2)", borderRadius: "50%", color: "#10b981" }}>
            <ShieldCheck size={32} />
          </div>
          <div>
            <h2 style={{ color: "#f8fafc", fontSize: "24px", marginBottom: "4px" }}>
              {isOldBetter ? "Old Regime is Better!" : "New Regime is Better!"}
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "15px" }}>
              You save <strong style={{ color: "#10b981" }}>{inr(savings)}</strong> by choosing this regime.
            </p>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <p className="muted">Estimated Tax</p>
          <h1 style={{ color: "#10b981", fontSize: "36px", fontWeight: "700" }}>{inr(betterRegime.totalTax)}</h1>
        </div>
      </div>

      <div className="dashboard-grid">
        
        {/* Left Column: Inputs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="panel">
            <h3 style={{ marginBottom: "24px" }}>Enter Your Details</h3>
            
            {/* Annual Income Input */}
            <div style={{ marginBottom: "32px" }}>
              <label style={{ marginBottom: "12px" }}>Annual Income (₹)</label>
              <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "12px" }}>
                <input 
                  type="number" 
                  value={income} 
                  onChange={(e) => setIncome(Number(e.target.value))} 
                  style={{ fontSize: "18px", fontWeight: "bold", color: "#6366f1", width: "180px" }}
                />
              </div>
              <input type="range" min="300000" max="5000000" step="50000" value={income} onChange={(e) => setIncome(+e.target.value)} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748b", marginTop: "8px" }}>
                <span>₹3L</span><span>₹50L</span>
              </div>
            </div>

            {/* Deductions Input with Auto-Estimate */}
            <div style={{ paddingTop: "24px", borderTop: "1px solid #1e293b" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <label style={{ margin: 0 }}>Total Deductions (Old Regime)</label>
                <button 
                  onClick={handleAutoEstimate}
                  style={{ background: "rgba(99, 102, 241, 0.15)", color: "#818cf8", border: "1px solid #6366f1", padding: "6px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "12px", fontWeight: "600" }}
                >
                  ✨ Auto-Estimate
                </button>
              </div>
              
              <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "12px" }}>
                <input 
                  type="number" 
                  value={deductions} 
                  onChange={(e) => setDeductions(Number(e.target.value))} 
                  style={{ fontSize: "18px", fontWeight: "bold", color: "#f59e0b", width: "180px" }}
                />
                <span className="muted">(80C, 80D, etc.)</span>
              </div>
              <input type="range" min="0" max="500000" step="10000" value={deductions} onChange={(e) => setDeductions(+e.target.value)} />
            </div>
          </div>

          {/* What are Deductions? Explainer */}
          <div className="panel" style={{ background: "#0b1120" }}>
            <h3 style={{ marginBottom: "16px", fontSize: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <HelpCircle size={18} color="#6366f1" /> Deductions kya hoti hain?
            </h3>
            <p className="muted" style={{ fontSize: "13px", lineHeight: "1.6", marginBottom: "12px" }}>
              Deductions wo paise hain jo aap tax bachane ke liye invest karte hain. Agar aapko exact amount nahi pata, toh upar diye gaye <strong>"Auto-Estimate"</strong> button par click karein. App aapki salary ke hisaab se ek typical amount set kar degi.
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <span style={{ background: "rgba(255,255,255,0.05)", padding: "4px 10px", borderRadius: "6px", fontSize: "12px", color: "#cbd5e1" }}>80C (PPF/LIC): ₹1.5L</span>
              <span style={{ background: "rgba(255,255,255,0.05)", padding: "4px 10px", borderRadius: "6px", fontSize: "12px", color: "#cbd5e1" }}>80D (Health Ins): ₹25k</span>
            </div>
          </div>
        </div>

        {/* Right Column: Charts & Breakdown */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          <div className="panel" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <h4 style={{ color: "#f8fafc", marginBottom: "16px", alignSelf: "flex-start" }}>Take-Home Salary Breakdown</h4>
            <div style={{ width: "100%", height: "200px" }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} stroke="none">
                    {pieData.map((entry, index) => <Cell key={index} fill={entry.fill} />)}
                  </Pie>
                  <Tooltip formatter={(value) => inr(value)} contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", width: "100%", marginTop: "12px" }}>
              <div style={{ textAlign: "center" }}>
                <p className="muted" style={{ fontSize: "12px" }}>Take Home</p>
                <p style={{ color: "#10b981", fontWeight: "bold" }}>{inr(income - betterRegime.totalTax)}</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p className="muted" style={{ fontSize: "12px" }}>Tax Paid</p>
                <p style={{ color: "#ef4444", fontWeight: "bold" }}>{inr(betterRegime.totalTax)}</p>
              </div>
            </div>
          </div>

          {/* Detailed Breakdown Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: isOldBetter ? "rgba(16, 185, 129, 0.05)" : "#1e293b", padding: "20px", borderRadius: "16px", border: `1px solid ${isOldBetter ? "#10b981" : "#334155"}`, position: "relative" }}>
              {isOldBetter && <CheckCircle2 size={24} color="#10b981" style={{ position: "absolute", top: 16, right: 16 }} />}
              <h4 style={{ color: isOldBetter ? "#10b981" : "#94a3b8", marginBottom: "12px" }}>Old Regime Tax</h4>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px" }}>
                <span className="muted">Taxable Income</span><span style={{ color: "#f8fafc" }}>{inr(oldTaxData.taxableIncome)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px" }}>
                <span className="muted">Base Tax</span><span style={{ color: "#f8fafc" }}>{inr(oldTaxData.baseTax)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "13px" }}>
                <span className="muted">Cess (4%)</span><span style={{ color: "#f8fafc" }}>{inr(oldTaxData.cess)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #334155", paddingTop: "12px" }}>
                <span style={{ fontWeight: "600", color: "#f8fafc" }}>Total Tax</span><span style={{ fontWeight: "700", color: isOldBetter ? "#10b981" : "#f8fafc" }}>{inr(oldTaxData.totalTax)}</span>
              </div>
            </div>

            <div style={{ background: !isOldBetter ? "rgba(16, 185, 129, 0.05)" : "#1e293b", padding: "20px", borderRadius: "16px", border: `1px solid ${!isOldBetter ? "#10b981" : "#334155"}`, position: "relative" }}>
              {!isOldBetter && <CheckCircle2 size={24} color="#10b981" style={{ position: "absolute", top: 16, right: 16 }} />}
              <h4 style={{ color: !isOldBetter ? "#10b981" : "#94a3b8", marginBottom: "12px" }}>New Regime Tax</h4>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px" }}>
                <span className="muted">Taxable Income</span><span style={{ color: "#f8fafc" }}>{inr(newTaxData.taxableIncome)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px" }}>
                <span className="muted">Base Tax</span><span style={{ color: "#f8fafc" }}>{inr(newTaxData.baseTax)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "13px" }}>
                <span className="muted">Cess (4%)</span><span style={{ color: "#f8fafc" }}>{inr(newTaxData.cess)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #334155", paddingTop: "12px" }}>
                <span style={{ fontWeight: "600", color: "#f8fafc" }}>Total Tax</span><span style={{ fontWeight: "700", color: !isOldBetter ? "#10b981" : "#f8fafc" }}>{inr(newTaxData.totalTax)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}