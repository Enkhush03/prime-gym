import { Link, useNavigate } from 'react-router-dom';
import MobileShell from '../components/MobileShell';

export default function SignupPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/signup/plans');
  };

  return (
    <MobileShell className="auth-shell">
      <div className="auth-topbar">⚔ БҮРТГҮҮЛЭХ</div>
      <form className="glass-card auth-card signup-card" onSubmit={handleSubmit}>
        <label className="input-row">
          <span>Овог нэр</span>
          <input type="text" placeholder="Таны бүтэн нэр" />
        </label>

        <label className="input-row">
          <span>И-мэйл</span>
          <input type="email" placeholder="example@prime.mn" />
        </label>

        <label className="input-row">
          <span>Утас</span>
          <input type="tel" placeholder="+976 0000 0000" />
        </label>

        <label className="input-row">
          <span>Нууц үг</span>
          <div className="password-wrap">
            <input type="password" placeholder="••••••••" />
            <button type="button" className="inline-icon">👁</button>
          </div>
        </label>

        <label className="checkbox-row">
          <input type="checkbox" />
          <span>Би үйлчилгээний нөхцөл болон нууцлалын бодлогыг хүлээн зөвшөөрч байна.</span>
        </label>

        <button className="primary-btn" type="submit">▣ БҮРТГҮҮЛЭХ</button>
        <Link to="/login" className="text-link secondary-space">НЭВТРЭХ</Link>
      </form>
    </MobileShell>
  );
}
