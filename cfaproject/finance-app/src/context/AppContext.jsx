import { createContext, useContext, useEffect, useState } from "react";
import { getData, saveData } from "../utils/storage";

const AppContext = createContext();

export function AppProvider({ children }) {
  // Force arrays if localStorage is corrupted

  // in Expense page
  const [transactions, setTransactions] = useState(() => {
    const data = getData("transactions", []);
    return Array.isArray(data) ? data : [];
  });
  
  // in investment page 
  const [investments, setInvestments] = useState(() => {
    const data = getData("investments", []);
    return Array.isArray(data) ? data : [];
  });
  
  const [budgets, setBudgets] = useState(() => {
    const data = getData("budgets", []);
    return Array.isArray(data) ? data : [];
  });
  
  const [virtualCash, setVirtualCash] = useState(() => {
    const data = getData("virtualCash", 100000);
    return typeof data === "number" ? data : 100000;
  });
  
  const [portfolio, setPortfolio] = useState(() => {
    const data = getData("portfolio", []);
    return Array.isArray(data) ? data : [];
  });

  // Automatically save to localStorage whenever state changes
  useEffect(() => saveData("transactions", transactions), [transactions]);
  useEffect(() => saveData("investments", investments), [investments]);
  useEffect(() => saveData("budgets", budgets), [budgets]);
  useEffect(() => saveData("virtualCash", virtualCash), [virtualCash]);
  useEffect(() => saveData("portfolio", portfolio), [portfolio]);

  // --- Transaction Actions ---  budget
  const addTransaction = (tx) => {
    setTransactions((prev) => [{ ...tx, id: Date.now() }, ...prev]);
  };
  
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Budget Actions ---
  const setBudget = (category, limit) => {
    setBudgets((prev) => {
      const exists = prev.find((b) => b.category === category);
      if (exists) return prev.map((b) => (b.category === category ? { ...b, limit } : b));
      return [...prev, { category, limit }];
    });
  };

  // --- Virtual Portfolio Actions (Simulator/Investments) ---
  const buyVirtual = (item, qty, price) => {
    const cost = qty * price;
    if (cost > virtualCash) return false; // Not enough cash
    
    setVirtualCash((c) => c - cost);
    setPortfolio((prev) => [
      ...prev,
      { id: Date.now(), symbol: item.symbol, name: item.name, qty, buyPrice: price, date: new Date().toISOString() }
    ]);
    return true;
  };

  const sellVirtual = (id, price) => {
    const pos = portfolio.find((p) => p.id === id);
    if (!pos) return;
    
    setVirtualCash((c) => c + pos.qty * price);
    setPortfolio((prev) => prev.filter((p) => p.id !== id));
  };

  // --- Computed Values ---
  const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
  const balance = totalIncome - totalExpense;

  return (
    <AppContext.Provider
      value={{
        transactions, addTransaction, deleteTransaction,
        investments, setInvestments,
        budgets, setBudget,
        virtualCash, portfolio, buyVirtual, sellVirtual,
        totalIncome, totalExpense, balance,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);