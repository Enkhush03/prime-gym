import { useNavigate } from 'react-router-dom';
import MobileShell from '../components/MobileShell';

const plans = [
  { name: 'Basic', price: '129,000₮', desc: '1 салбар, стандарт хөтөлбөр' },
  { name: 'Pro', price: '189,000₮', desc: 'Олон салбар, diet + workout plan', featured: true },
  { name: 'Elite', price: '259,000₮', desc: 'Personal trainer priority, manager support' },
];

export default function PlansPage() {
  const navigate = useNavigate();
  return (
    <MobileShell>
      <div className="auth-topbar">⟵ ТӨЛӨВЛӨГӨӨ СОНГОХ</div>
      <section className="section-block">
        <h1 className="page-heading">Гишүүнчлэлийн төлөвлөгөө</h1>
        <p className="subdued">/signUp/plans endpoint-д холбогдох UI prototype.</p>
      </section>
      <section className="plan-list">
        {plans.map((plan) => (
          <article key={plan.name} className={`glass-card plan-card ${plan.featured ? 'featured' : ''}`}>
            <div>
              <h3>{plan.name}</h3>
              <p>{plan.desc}</p>
            </div>
            <strong>{plan.price}</strong>
          </article>
        ))}
      </section>
      <button className="primary-btn sticky-btn" onClick={() => navigate('/home')}>ҮРГЭЛЖЛҮҮЛЭХ</button>
    </MobileShell>
  );
}
