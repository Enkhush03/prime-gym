import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import MobileShell from "../components/MobileShell";
import { authApi } from "../services/api";

export default function SignupPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ") || parts[0] || "";

    if (!firstName || !lastName) {
      setError("Овог, нэрээ бүтнээр оруулна уу");
      return;
    }

    setLoading(true);
    try {
      const data = await authApi.signup({
        firstName,
        lastName,
        email,
        phoneNumber,
        password,
      });
      if (data?.token) {
        localStorage.setItem("authToken", data.token);
      }
      if (data?.user?.memberId) {
        localStorage.setItem("memberId", String(data.user.memberId));
      }
      navigate("/signup/plans");
    } catch (err) {
      setError(err.message || "Бүртгүүлэх үед алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileShell className="auth-shell">
      <div className="auth-topbar">⚔ БҮРТГҮҮЛЭХ</div>
      <form
        className="glass-card auth-card signup-card"
        onSubmit={handleSubmit}
      >
        <label className="input-row">
          <span>Овог нэр</span>
          <input
            type="text"
            placeholder="Таны бүтэн нэр"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </label>

        <label className="input-row">
          <span>И-мэйл</span>
          <input
            type="email"
            placeholder="example@prime.mn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="input-row">
          <span>Утас</span>
          <input
            type="tel"
            placeholder="+976 0000 0000"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
        </label>

        <label className="input-row">
          <span>Нууц үг</span>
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

        <label className="checkbox-row">
          <input type="checkbox" />
          <span>
            Би үйлчилгээний нөхцөл болон нууцлалын бодлогыг хүлээн зөвшөөрч
            байна.
          </span>
        </label>

        <button className="primary-btn" type="submit" disabled={loading}>
          {loading ? "Түр хүлээнэ үү..." : "▣ БҮРТГҮҮЛЭХ"}
        </button>
        <Link to="/login" className="text-link secondary-space">
          НЭВТРЭХ
        </Link>
      </form>
    </MobileShell>
  );
}
