import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileShell from "../components/MobileShell";
import BottomNav from "../components/BottomNav";
import { memberApi } from "../services/api";

export default function DietPlanPage() {
  const navigate = useNavigate();
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDietPlan() {
      try {
        setLoading(true);
        const data = await memberApi.fetchDietPlan();
        setDietPlan(data);
      } catch (err) {
        setError(err.message || "Diet plan ачаалж чадсангүй");
      } finally {
        setLoading(false);
      }
    }

    loadDietPlan();
  }, []);

  return (
    <MobileShell>
      <header className="screen-header slim-header align-left">
        <button className="header-action" onClick={() => navigate(-1)}>
          ⟵
        </button>
        <div className="screen-title brand-title">DIET PLAN</div>
        <div className="header-action" />
      </header>

      {loading ? <p className="subdued">Diet plan ачаалж байна...</p> : null}
      {error ? <p className="danger-text">{error}</p> : null}

      <section className="glass-card measure-card">
        <h2 className="section-title">
          ЗОРИЛГО: {(dietPlan?.goal || "maintenance").toUpperCase()}
        </h2>
        <div className="measure-grid">
          <article className="measure-item">
            <span>Өдрийн калори</span>
            <strong>{dietPlan?.targets?.dailyCalories ?? 0} ккал</strong>
          </article>
          <article className="measure-item">
            <span>Уураг / Өөх / Нүүрс ус</span>
            <strong>
              {dietPlan?.targets?.proteinG ?? 0}g /{" "}
              {dietPlan?.targets?.fatG ?? 0}g / {dietPlan?.targets?.carbsG ?? 0}
              g
            </strong>
          </article>
          <article className="measure-item glow">
            <span>Усны хэмжээ</span>
            <strong>{dietPlan?.targets?.waterLiters ?? 0} л</strong>
          </article>
        </div>
      </section>

      <section className="glass-card measure-card">
        <div className="section-title-row">
          <h2 className="section-title">ХООЛНЫ ХУВААРЬ</h2>
        </div>
        <div className="stack-list" style={{ marginTop: 12 }}>
          {(dietPlan?.mealPlan || []).map((item, idx) => (
            <article className="glass-card option-card" key={idx}>
              <span>🍽️</span>
              <div>
                <h3>Meal {idx + 1}</h3>
                <p>{item}</p>
              </div>
            </article>
          ))}
          {!loading && !(dietPlan?.mealPlan || []).length ? (
            <p className="subdued">Одоогоор diet plan үүсээгүй байна.</p>
          ) : null}
        </div>
      </section>

      <section className="glass-card measure-card">
        <div className="section-title-row">
          <h2 className="section-title">ЗӨВЛӨМЖ</h2>
        </div>
        <ul
          className="subdued"
          style={{ marginTop: 10, paddingLeft: 20, lineHeight: 1.7 }}
        >
          {(dietPlan?.notes || []).map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </section>

      <BottomNav />
    </MobileShell>
  );
}
