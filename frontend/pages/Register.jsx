import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) return setError("All fields are required");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");
    setError("");
    setLoading(true);
    try {
      await API.post("/auth/register", form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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
        <h1 style={styles.hero}>Your team's work,<br />organized.</h1>
        <p style={styles.sub}>Join thousands of teams who ship faster with TaskFlow.</p>
        <div style={styles.stats}>
          {[["Projects", "Unlimited"], ["Team Members", "Unlimited"], ["Storage", "Free"]].map(([k, v]) => (
            <div key={k} style={styles.stat}>
              <span style={styles.statVal}>{v}</span>
              <span style={styles.statKey}>{k}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Create your account</h2>
          <p style={styles.cardSub}>Free forever. No credit card needed.</p>

          {error && <div style={styles.error}>{error}</div>}

          {[
            { label: "Full name", name: "name", type: "text", placeholder: "Aakash Kumar" },
            { label: "Email", name: "email", type: "email", placeholder: "you@example.com" },
            { label: "Password", name: "password", type: "password", placeholder: "Min. 6 characters" },
          ].map((f) => (
            <div key={f.name}>
              <label style={styles.label}>{f.label}</label>
              <input
                type={f.type}
                name={f.name}
                placeholder={f.placeholder}
                value={form[f.name]}
                onChange={handle}
                style={styles.input}
              />
            </div>
          ))}

          <button onClick={handleRegister} disabled={loading} style={styles.btn}>
            {loading ? "Creating account..." : "Create account"}
          </button>

          <p style={styles.footer}>
            Already have an account?{" "}
            <Link to="/" style={styles.link}>Sign in</Link>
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
  sub: { color: "#c7d2fe", fontSize: "16px", margin: "0 0 48px", lineHeight: 1.6 },
  stats: { display: "flex", gap: "32px" },
  stat: { display: "flex", flexDirection: "column", gap: "4px" },
  statVal: { color: "white", fontSize: "22px", fontWeight: "700" },
  statKey: { color: "#a5b4fc", fontSize: "12px" },
  right: { width: "480px", background: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" },
  card: { background: "white", borderRadius: "16px", padding: "40px", width: "100%", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" },
  cardTitle: { margin: "0 0 4px", fontSize: "24px", fontWeight: "700", color: "#111827" },
  cardSub: { margin: "0 0 28px", color: "#6b7280", fontSize: "14px" },
  error: { background: "#fee2e2", color: "#b91c1c", padding: "10px 14px", borderRadius: "8px", fontSize: "13px", marginBottom: "16px" },
  label: { display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" },
  input: { width: "100%", padding: "11px 14px", borderRadius: "8px", border: "1.5px solid #e5e7eb", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box", color: "#111827" },
  btn: { width: "100%", padding: "12px", background: "#4f46e5", color: "white", border: "none", borderRadius: "8px", fontWeight: "600", fontSize: "15px", cursor: "pointer", marginTop: "4px" },
  footer: { textAlign: "center", marginTop: "20px", fontSize: "13px", color: "#6b7280" },
  link: { color: "#4f46e5", fontWeight: "600", textDecoration: "none" },
};

export default Register;