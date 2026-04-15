import { useEffect, useMemo, useState } from "react";
import BottomNav from "../components/BottomNav";
import MobileShell from "../components/MobileShell";
import { memberApi } from "../services/api";

export default function BranchesPage() {
  const [branches, setBranches] = useState([]);
  const [trainerCount, setTrainerCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBranches() {
      try {
        setLoading(true);
        const branchList = await memberApi.fetchBranches();
        setBranches(branchList || []);
      } catch (err) {
        setError(err.message || "Салбарын мэдээлэл ачаалж чадсангүй");
      } finally {
        setLoading(false);
      }
    }

    loadBranches();
  }, []);

  const featured = branches[0];

  useEffect(() => {
    async function loadTrainers() {
      if (!featured?.branchId) {
        setTrainerCount(0);
        return;
      }

      try {
        const trainers = await memberApi.fetchTrainers(featured.branchId);
        setTrainerCount(trainers.length || 0);
      } catch {
        setTrainerCount(0);
      }
    }

    loadTrainers();
  }, [featured?.branchId]);

  const otherBranches = useMemo(() => branches.slice(1), [branches]);

  return (
    <MobileShell>
      <header className="top-brand-row">
        <div className="brand-avatar">🏋️</div>
        <div className="brand-title">PRIME GYM</div>
        <div className="header-action">🔔</div>
      </header>

      <section className="map-hero">
        <div className="map-overlay">MAP</div>
        <div className="toggle-pill">
          <button className="toggle-active">MAP</button>
          <button>ЖАГСААЛТ</button>
        </div>
      </section>

      {loading ? (
        <p className="subdued">Салбарын мэдээлэл ачаалж байна...</p>
      ) : null}
      {error ? <p className="danger-text">{error}</p> : null}

      {featured ? (
        <section className="glass-card featured-branch">
          <div className="branch-image"></div>
          <h2>{featured.name.toUpperCase()}</h2>
          <p>{featured.location}</p>
          <div className="metric-chip-row">
            <div className="metric-chip">
              <span>Цагийн хуваарь</span>
              <strong>{featured.openingHours || "Тодорхойгүй"}</strong>
            </div>
            <div className="metric-chip">
              <span>Тренер</span>
              <strong className="alert-text">{trainerCount}</strong>
            </div>
          </div>
          <div className="icon-row">
            <span>⚔</span>
            <span>🏊</span>
            <span>🚘</span>
          </div>
        </section>
      ) : null}

      <section className="stack-list section-block no-top-gap">
        {otherBranches.map((branch) => (
          <article className="glass-card branch-mini" key={branch.branchId}>
            <div className="branch-mini-thumb">🏢</div>
            <div>
              <h3>{branch.name.toUpperCase()}</h3>
              <p>{String(branch.location || "").toUpperCase()}</p>
              <strong
                className={
                  branch.status === "Active" ? "success-text" : "danger-text"
                }
              >
                {branch.status === "Active" ? "◉ " : "⛔ "}
                {branch.status === "Active" ? "Нээлттэй" : "Идэвхгүй"}
              </strong>
            </div>
          </article>
        ))}
        {!loading && !error && branches.length === 0 ? (
          <p className="subdued">Салбар олдсонгүй.</p>
        ) : null}
      </section>

      <BottomNav />
    </MobileShell>
  );
}
