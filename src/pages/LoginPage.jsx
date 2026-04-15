import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import MobileShell from "../components/MobileShell";
import { authApi } from "../services/api";

export default function LoginPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await authApi.login({ identifier, password });
      if (data?.token) {
        localStorage.setItem("authToken", data.token);
      }
      if (data?.user?.memberId) {
        localStorage.setItem("memberId", String(data.user.memberId));
      }
      navigate("/home");
    } catch (err) {
      setError(err.message || "Нэвтрэх үед алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileShell className="auth-shell">
      <div className="auth-topbar">⚔ НЭВТРЭХ</div>
      <section className="hero-copy">
        <h1>
          PRIME GYM-Д <br />
          <span>ТАВТАЙ МОРИЛ</span>
        </h1>
      </section>

      <form className="glass-card auth-card" onSubmit={handleSubmit}>
        <label className="input-row">
          <span>✉ И-мэйл хаяг</span>
          <input
            type="text"
            placeholder="email@prime.mn эсвэл утас"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
        </label>

        <label className="input-row">
          <span>🔒 Нууц үг</span>
          <div className="password-wrap">
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="button" className="inline-icon">
              👁
            </button>
          </div>
        </label>

        {error ? <p className="danger-text">{error}</p> : null}

        <Link to="#" className="muted-link right">
          Нууц үгээ мартсан уу?
        </Link>
        <button className="primary-btn" type="submit" disabled={loading}>
          {loading ? "Түр хүлээнэ үү..." : "▣ НЭВТРЭХ"}
        </button>
        <div className="divider">ЭСВЭЛ</div>
        <Link to="/signup" className="text-link">
          БҮРТГЭЛ ҮҮСГЭХ
        </Link>
      </form>
    </MobileShell>
  );
}
