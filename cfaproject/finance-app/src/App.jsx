import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { AppProvider } from "./context/AppContext";
import { LearnProvider } from "./context/LearnContext";

import Layout from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";

import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Investments from "./pages/Investments";
import Simulator from "./pages/Simulator";
import Learn from "./pages/Learn";
import Calculators from "./pages/Calculators";
import Tax from "./pages/Tax";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState(""); // Global Toast State

  useEffect(() => {
    const savedUser = localStorage.getItem("finguru_user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toastMsg) {
      const timer = setTimeout(() => setToastMsg(""), 1500);
      return () => clearTimeout(timer);
    }
  }, [toastMsg]);

  if (loading) return <div style={{ padding: 20, color: 'white', background: '#030712', height: '100vh' }}>Loading FinGuru...</div>;

  return (
    <AppProvider>
      <LearnProvider>
        <BrowserRouter>
          {/* Global Toast Render */}
          {toastMsg && (
            <div className="custom-toast">
              <CheckCircle size={20} color="#10b981" />
              <span>{toastMsg}</span>
            </div>
          )}

          <Routes>
            <Route path="/" element={user ? <Navigate to="/app" /> : <LandingPage />} />
            <Route path="/auth" element={user ? <Navigate to="/app" /> : <AuthPage setUser={setUser} setToastMsg={setToastMsg} />} />
            
            {/* Protected Routes: If not logged in, go to Landing Page (/), NOT /auth */}
            <Route path="/app" element={user ? <Layout setUser={setUser} setToastMsg={setToastMsg} /> : <Navigate to="/" />}>
              <Route index element={<Dashboard />} />
              <Route path="expenses" element={<Expenses />} />
              <Route path="investments" element={<Investments />} />
              <Route path="simulator" element={<Simulator />} />
              <Route path="learn" element={<Learn />} />
              <Route path="calculators" element={<Calculators />} />
              <Route path="tax" element={<Tax />} />
            </Route>

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </LearnProvider>
    </AppProvider>
  );
}