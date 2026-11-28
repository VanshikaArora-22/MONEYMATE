import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Activity } from "lucide-react";

export default function AuthPage({ setUser, setToastMsg }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user navigated from a "Sign Up" button
  // Agar Landing page se "Create Account" par click hua hai, toh isSignup true hoga
  const isSignupRoute = location.state?.isSignup === true;

  // Default to Signup if true, else default to Login
  const [isLogin, setIsLogin] = useState(!isSignupRoute); 
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) return;

    const userData = { 
      name: isLogin ? email.split("@")[0] : name, 
      email: email 
    };
    
    localStorage.setItem("finguru_user", JSON.stringify(userData));
    setUser(userData); 
    setToastMsg(isLogin ? "Welcome back!" : "Account created successfully!");
    navigate("/app"); 
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-grid-bg"></div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }} 
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="glow-orb orb-1" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }} 
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="glow-orb orb-2" 
      />

      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="auth-card"
      >
        <div className="auth-header">
          <h2 className="logo" style={{ color: '#ffffff', fontSize: '28px', textAlign: 'center' }}>
            Money<span style={{ color: '#6366f1' }}>Māte</span>
          </h2>
          <h3>{isLogin ? "Welcome Back" : "Create an Account"}</h3>
          <p>{isLogin ? "Login to access your dashboard" : "Start your financial journey today"}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Full Name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          )}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          
          <button type="submit" className="btn glow-btn" style={{ width: "100%", marginTop: 10, padding: '14px' }}>
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="auth-switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>

        <div style={{ marginTop: 24, textAlign: 'center', fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <Activity size={14} /> Educational Simulator - No real money.
        </div>
      </motion.div>
    </div>
  );
}