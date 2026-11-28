import { useState } from "react";
import { useApp } from "../context/AppContext";
import { inr, today } from "../utils/format";
import { Trash2, ArrowUpRight, ArrowDownRight } from "lucide-react";

const categories = ["Food", "Rent", "Transport", "Bills", "Shopping", "Health", "Entertainment", "Salary", "Other"];

export default function Expenses() {
  const { transactions, addTransaction, deleteTransaction } = useApp();
  
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState(500);
  const [category, setCategory] = useState("Food");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(today());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (amount <= 0) return;
    
    addTransaction({ 
      type, 
      amount: Number(amount), 
      category, 
      note, 
      date 
    });
    
    setAmount(500);
    setNote("");
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Expense Tracker</h1>
        <p className="muted">Log your daily transactions accurately.</p>
      </div>

      <form className="panel" onSubmit={handleSubmit}>
        <div className="form-row">
          {/* Type Toggle */}
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label>Transaction Type</label>
            <div className="toggle-group">
              <button 
                type="button"
                className={`toggle-btn ${type === 'expense' ? 'active-expense' : ''}`}
                onClick={() => setType("expense")}
              >
                Expense
              </button>
              <button 
                type="button"
                className={`toggle-btn ${type === 'income' ? 'active-income' : ''}`}
                onClick={() => setType("income")}
              >
                Income
              </button>
            </div>
          </div>

          {/* Date */}
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>

        {/* Amount & Slider */}
        <div className="form-row" style={{ alignItems: "center" }}>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label>Amount (₹)</label>
            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                style={{ width: "120px", fontSize: "18px", fontWeight: "700", color: "#10b981" }}
              />
              <div style={{ flex: 1 }}>
                <input 
                  type="range" 
                  min="0" 
                  max={type === 'income' ? "200000" : "50000"} 
                  step="100"
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Category & Note */}
        <div className="form-row">
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ flex: 2, minWidth: "250px" }}>
            <label>Note (Optional)</label>
            <input 
              type="text" 
              placeholder="e.g. Lunch with team" 
              value={note} 
              onChange={(e) => setNote(e.target.value)} 
            />
          </div>
        </div>

        <button type="submit" className="btn glow-btn" style={{ width: "100%", marginTop: "10px" }}>
          Add Transaction
        </button>
      </form>

      {/* Transactions List */}
      <div className="panel">
        <h3 style={{ marginBottom: "20px" }}>Recent Transactions</h3>
        {transactions.length === 0 ? (
          <p className="muted" style={{ padding: "20px 0" }}>No transactions yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Note</th>
                  <th>Amount</th>
                  <th style={{ textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id}>
                    <td className="muted" style={{ margin: 0 }}>{t.date}</td>
                    <td>
                      <span style={{ 
                        display: "inline-flex", alignItems: "center", gap: "4px",
                        color: t.type === "income" ? "#10b981" : "#ef4444",
                        fontWeight: "600", textTransform: "capitalize"
                      }}>
                        {t.type === "income" ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                        {t.type}
                      </span>
                    </td>
                    <td>{t.category}</td>
                    <td className="muted" style={{ margin: 0 }}>{t.note || "-"}</td>
                    <td style={{ fontWeight: "600", color: t.type === "income" ? "#10b981" : "#f8fafc" }}>
                      {t.type === "income" ? "+" : "-"}{inr(t.amount)}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button 
                        onClick={() => deleteTransaction(t.id)} 
                        style={{ background: "none", border: "none", cursor: "pointer", color: "#ef4444" }}
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}