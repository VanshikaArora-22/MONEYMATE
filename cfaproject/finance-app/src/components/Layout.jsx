import { Link, useLocation, Outlet } from "react-router-dom";
import { 
  LayoutDashboard, Receipt, Briefcase, 
  BookOpen, Calculator, Percent, LogOut, Wallet
} from "lucide-react";

export default function Layout({ setUser, setToastMsg }) { 
  const location = useLocation();
  
  const userData = JSON.parse(localStorage.getItem("finguru_user"));
  const userName = userData?.name || "Trader";

  const handleLogout = () => {
    localStorage.removeItem("finguru_user");
    setToastMsg("Logged out successfully!"); 
    setUser(null); 
  };

  const navItems = [
    { name: "Dashboard", path: "/app", icon: <LayoutDashboard size={20} /> }, 
    { name: "Expenses", path: "/app/expenses", icon: <Receipt size={20} /> },
    { name: "Investments", path: "/app/investments", icon: <Briefcase size={20} /> },
    { name: "Learn", path: "/app/learn", icon: <BookOpen size={20} /> },
    { name: "Calculators", path: "/app/calculators", icon: <Calculator size={20} /> },
    { name: "Taxation", path: "/app/tax", icon: <Percent size={20} /> },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-main)" }}>
      
      {/* LEFT SIDEBAR */}
      <aside style={{ 
        width: "260px", 
        background: "var(--bg-sidebar)", 
        borderRight: "1px solid var(--border-color)",
        display: "flex", 
        flexDirection: "column", 
        position: "fixed", 
        height: "100vh", 
        left: 0, 
        top: 0, 
        zIndex: 20
      }}>
        
        {/* Logo Section - Clickable */}
        <Link to="/app" style={{ 
            height: "70px", 
            padding: "0 24px", 
            display: "flex", 
            alignItems: "center", 
            gap: "10px", 
            borderBottom: "1px solid var(--border-color)", 
            flexShrink: 0, 
            textDecoration: "none", 
            cursor: "pointer" 
          }}>
          <div style={{ background: "var(--accent-primary)", padding: "6px", borderRadius: "8px" }}>
            <Wallet size={20} color="#ffffff" />
          </div>
          <span style={{ fontSize: "20px", fontWeight: "700", color: "var(--text-primary)" }}>MoneyMāte</span>
        </Link>

        {/* Navigation Links */}
        <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: "8px", flex: 1, overflowY: "auto" }}>
          {navItems.map((item) => {
            const isActive = item.path === "/app" 
              ? location.pathname === "/app" 
              : location.pathname.startsWith(item.path);

            return (
              <Link key={item.path} to={item.path} style={{
                  display: "flex", 
                  alignItems: "center", 
                  gap: "12px", 
                  padding: "12px 16px",
                  borderRadius: "10px", 
                  textDecoration: "none", 
                  fontSize: "15px", 
                  fontWeight: "500",
                  color: isActive ? "#ffffff" : "var(--text-secondary)",
                  background: isActive ? "var(--accent-primary)" : "transparent", 
                  transition: "all 0.2s"
                }}>
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, marginLeft: "260px", display: "flex", flexDirection: "column" }}>
        
        {/* TOP HEADER */}
        <header style={{ 
          height: "70px", 
          background: "var(--bg-sidebar)", 
          borderBottom: "1px solid var(--border-color)",
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between", 
          padding: "0 32px",
          position: "sticky", 
          top: 0, 
          zIndex: 10, 
          flexShrink: 0
        }}>
          <div style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
            Welcome, <span style={{ color: "var(--text-primary)", fontWeight: "600" }}>{userName}</span> 👋
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button onClick={handleLogout} style={{
                display: "flex", 
                alignItems: "center", 
                gap: "8px", 
                background: "var(--color-negative)", 
                color: "#fff", 
                border: "none", 
                padding: "8px 16px", 
                borderRadius: "8px", 
                fontSize: "14px",
                fontWeight: "600", 
                cursor: "pointer", 
                transition: "background 0.2s"
              }}
              onMouseOver={(e) => e.currentTarget.style.background = "#e11d48"}
              onMouseOut={(e) => e.currentTarget.style.background = "var(--color-negative)"}
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main style={{ padding: "32px", flex: 1 }}>
          <Outlet context={{ setToastMsg }} />
        </main>
      </div>
    </div>
  );
}