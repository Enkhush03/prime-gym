import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import MobileShell from "../components/MobileShell";
import { authApi } from "../services/api";

export default function PlansPage() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlans() {
      try {
        setLoading(true);
        const data = await authApi.fetchPlans();
        setPlans(data || []);
      } catch (err) {
        setError(err.message || "Төлөвлөгөө ачаалж чадсангүй");
      } finally {
        setLoading(false);
      }
    }

    loadPlans();
  }, []);

  const formattedPlans = plans.map((plan, idx) => ({
    name: plan.name,
    price: `${Number(plan.price).toLocaleString()}₮`,
    desc:
      plan.description ||
      `${plan.durationMonths} сар · ${plan.branchAccessType}`,
    featured: idx === 1,
  }));

  return (
    <MobileShell>
      <div className="auth-topbar">⟵ ТӨЛӨВЛӨГӨӨ СОНГОХ</div>
      <section className="section-block">
        <h1 className="page-heading">Гишүүнчлэлийн төлөвлөгөө</h1>
        <p className="subdued">
          /signUp/plans endpoint-д холбогдох UI prototype.
        </p>
      </section>
      <section className="plan-list">
        {loading ? <p className="subdued">Төлөвлөгөө ачаалж байна...</p> : null}
        {error ? <p className="danger-text">{error}</p> : null}
        {!loading &&
          !error &&
          formattedPlans.map((plan) => (
            <article
              key={plan.name}
              className={`glass-card plan-card ${plan.featured ? "featured" : ""}`}
            >
              <div>
                <h3>{plan.name}</h3>
                <p>{plan.desc}</p>
              </div>
              <strong>{plan.price}</strong>
            </article>
          ))}
      </section>
      <button
        className="primary-btn sticky-btn"
        onClick={() => navigate("/home")}
      >
        ҮРГЭЛЖЛҮҮЛЭХ
      </button>
    </MobileShell>
  );
}
