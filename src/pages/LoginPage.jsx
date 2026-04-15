import { Link, useNavigate } from 'react-router-dom';
import MobileShell from '../components/MobileShell';

export default function LoginPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/home');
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
          <input type="email" placeholder="email@prime.mn" />
        </label>

        <label className="input-row">
          <span>🔒 Нууц үг</span>
          <div className="password-wrap">
            <input type="password" placeholder="••••••••" />
            <button type="button" className="inline-icon">👁</button>
          </div>
        </label>

        <Link to="#" className="muted-link right">Нууц үгээ мартсан уу?</Link>
        <button className="primary-btn" type="submit">▣ БҮРТГҮҮЛЭХ</button>
        <div className="divider">ЭСВЭЛ</div>
        <Link to="/signup" className="text-link">БҮРТГЭЛ ҮҮСГЭХ</Link>
      </form>
    </MobileShell>
  );
}
