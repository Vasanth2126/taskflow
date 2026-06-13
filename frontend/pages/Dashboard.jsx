import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await API.get("/dashboard");
        setStats(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const cards = [
    { label: "Total Projects", value: stats.totalProjects, color: "#4f46e5", bg: "#eef2ff" },
    { label: "Total Tasks",    value: stats.totalTasks,    color: "#0891b2", bg: "#ecfeff" },
    { label: "Completed",      value: stats.completedTasks, color: "#16a34a", bg: "#f0fdf4" },
    { label: "In Progress",    value: stats.inProgressTasks || 0, color: "#d97706", bg: "#fffbeb" },
    { label: "Pending",        value: stats.pendingTasks,  color: "#ea580c", bg: "#fff7ed" },
  ];

  const completionRate = stats.totalTasks
    ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
    : 0;

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ margin: "0 0 4px", fontSize: "24px", color: "#111827" }}>
            Welcome back, {user?.name} 👋
          </h1>
          <p style={{ margin: 0, color: "#6b7280" }}>
            Here's what's happening with your projects today.
          </p>
        </div>

        {/* Stat Cards */}
        {loading ? (
          <p style={{ color: "#6b7280" }}>Loading stats...</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "32px" }}>
            {cards.map((card) => (
              <div key={card.label} style={{
                background: card.bg,
                border: `1px solid ${card.color}22`,
                borderRadius: "12px",
                padding: "24px",
              }}>
                <p style={{ margin: "0 0 8px", fontSize: "13px", color: "#6b7280", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {card.label}
                </p>
                <p style={{ margin: 0, fontSize: "36px", fontWeight: "700", color: card.color }}>
                  {card.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Progress Bar */}
        <div style={{
          background: "white",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          padding: "24px",
          marginBottom: "24px"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <span style={{ fontWeight: "600", color: "#111827" }}>Overall Completion</span>
            <span style={{ fontWeight: "700", color: "#16a34a" }}>{completionRate}%</span>
          </div>
          <div style={{ background: "#f3f4f6", borderRadius: "999px", height: "10px", overflow: "hidden" }}>
            <div style={{
              width: `${completionRate}%`,
              background: "linear-gradient(90deg, #4f46e5, #16a34a)",
              height: "100%",
              borderRadius: "999px",
              transition: "width 0.5s ease"
            }} />
          </div>
          <p style={{ margin: "10px 0 0", fontSize: "13px", color: "#6b7280" }}>
            {stats.completedTasks} of {stats.totalTasks} tasks completed
          </p>
        </div>

        {/* Quick Actions */}
        <div style={{
          background: "white",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          padding: "24px"
        }}>
          <h3 style={{ margin: "0 0 16px", color: "#111827" }}>Quick Actions</h3>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button onClick={() => navigate("/projects")} style={{
              background: "#4f46e5", color: "white", border: "none",
              padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: "500"
            }}>
              + New Project
            </button>
            <button onClick={() => navigate("/tasks")} style={{
              background: "white", color: "#4f46e5", border: "2px solid #4f46e5",
              padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: "500"
            }}>
              View Tasks
            </button>
          </div>
        </div>

      </div>
    </>
  );
}

export default Dashboard;