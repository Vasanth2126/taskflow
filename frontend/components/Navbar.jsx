import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate("/"); };

  const navLinks = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/projects", label: "Projects" },
    { to: "/tasks", label: "Tasks" },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/dashboard" style={styles.brand}>
          <div style={styles.logo}>T</div>
          <span style={styles.brandName}>TaskFlow</span>
        </Link>

        <div style={styles.links}>
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} style={{
              ...styles.link,
              ...(location.pathname === to ? styles.activeLink : {}),
            }}>
              {label}
              {location.pathname === to && <div style={styles.activeDot} />}
            </Link>
          ))}
        </div>

        <div style={styles.right}>
          {user && (
            <>
              <div style={styles.avatar}>
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span style={styles.userName}>{user.name}</span>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: { background: "white", borderBottom: "1px solid #e5e7eb", position: "sticky", top: 0, zIndex: 100 },
  inner: { maxWidth: "1200px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  brand: { display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" },
  logo: { width: "32px", height: "32px", background: "#4f46e5", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", color: "white", fontSize: "16px" },
  brandName: { fontWeight: "700", fontSize: "18px", color: "#111827" },
  links: { display: "flex", gap: "4px" },
  link: { padding: "8px 14px", borderRadius: "8px", textDecoration: "none", fontSize: "14px", fontWeight: "500", color: "#6b7280", position: "relative", transition: "color 0.15s" },
  activeLink: { color: "#4f46e5", background: "#eef2ff" },
  activeDot: { position: "absolute", bottom: "-1px", left: "50%", transform: "translateX(-50%)", width: "4px", height: "4px", borderRadius: "50%", background: "#4f46e5" },
  right: { display: "flex", alignItems: "center", gap: "12px" },
  avatar: { width: "32px", height: "32px", borderRadius: "50%", background: "#4f46e5", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "13px" },
  userName: { fontSize: "14px", fontWeight: "500", color: "#374151" },
  logoutBtn: { padding: "7px 16px", background: "white", color: "#374151", border: "1.5px solid #e5e7eb", borderRadius: "8px", cursor: "pointer", fontSize: "13px", fontWeight: "500" },
};

export default Navbar;