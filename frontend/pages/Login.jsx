import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) return setError("All fields are required");
    setError("");
    setLoading(true);
    try {
      const { data } = await API.post("/auth/login", { email, password });
      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <div style={styles.brand}>
          <div style={styles.logo}>T</div>
          <span style={styles.brandName}>TaskFlow</span>
        </div>
        <h1 style={styles.hero}>Manage work,<br />not chaos.</h1>
        <p style={styles.sub}>Projects, tasks, and team comments — all in one place.</p>
        <div style={styles.featureList}>
          {["Kanban boards for every project", "Real-time task status updates", "Team comments on every task"].map((f) => (
            <div key={f} style={styles.feature}>
              <span style={styles.check}>✓</span> {f}
            </div>
          ))}
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Welcome back</h2>
          <p style={styles.cardSub}>Sign in to your account</p>

          {error && <div style={styles.error}>{error}</div>}

          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            style={styles.input}
          />

          <button onClick={handleLogin} disabled={loading} style={styles.btn}>
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p style={styles.footer}>
            No account?{" "}
            <Link to="/register" style={styles.link}>Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { display: "flex", minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" },
  left: { flex: 1, background: "#4f46e5", padding: "60px 56px", display: "flex", flexDirection: "column", justifyContent: "center" },
  brand: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "56px" },
  logo: { width: "36px", height: "36px", background: "white", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", color: "#4f46e5", fontSize: "18px" },
  brandName: { color: "white", fontWeight: "700", fontSize: "20px" },
  hero: { color: "white", fontSize: "42px", fontWeight: "800", lineHeight: 1.15, margin: "0 0 16px" },
  sub: { color: "#c7d2fe", fontSize: "16px", margin: "0 0 40px", lineHeight: 1.6 },
  featureList: { display: "flex", flexDirection: "column", gap: "12px" },
  feature: { color: "#e0e7ff", fontSize: "14px", display: "flex", alignItems: "center", gap: "10px" },
  check: { background: "#6366f1", borderRadius: "50%", width: "20px", height: "20px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "11px", color: "white", flexShrink: 0 },
  right: { width: "480px", background: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" },
  card: { background: "white", borderRadius: "16px", padding: "40px", width: "100%", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" },
  cardTitle: { margin: "0 0 4px", fontSize: "24px", fontWeight: "700", color: "#111827" },
  cardSub: { margin: "0 0 28px", color: "#6b7280", fontSize: "14px" },
  error: { background: "#fee2e2", color: "#b91c1c", padding: "10px 14px", borderRadius: "8px", fontSize: "13px", marginBottom: "16px" },
  label: { display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" },
  input: { width: "100%", padding: "11px 14px", borderRadius: "8px", border: "1.5px solid #e5e7eb", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box", outline: "none", color: "#111827" },
  btn: { width: "100%", padding: "12px", background: "#4f46e5", color: "white", border: "none", borderRadius: "8px", fontWeight: "600", fontSize: "15px", cursor: "pointer", marginTop: "4px" },
  footer: { textAlign: "center", marginTop: "20px", fontSize: "13px", color: "#6b7280" },
  link: { color: "#4f46e5", fontWeight: "600", textDecoration: "none" },
};

export default Login;