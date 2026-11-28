import { NavLink } from "react-router-dom";

const links = [
  { to: "/app", label: "Dashboard" },
  { to: "/app/expenses", label: "Expenses" },
  { to: "/app/investments", label: "Investments" },
  { to: "/app/simulator", label: "Simulator" },
  { to: "/app/learn", label: "Learn" },
  { to: "/app/calculators", label: "Calculators" },
  { to: "/app/tax", label: "Tax" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Fin<span>Guru</span></h2>
      <nav>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/app"}
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}