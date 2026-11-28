export default function StatCard({ label, value, color }) {
    return (
      <div className="stat-card" style={{ borderLeftColor: color || "#6366f1" }}>
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
      </div>
    );
  }