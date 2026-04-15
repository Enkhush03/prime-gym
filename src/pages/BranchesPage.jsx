import BottomNav from '../components/BottomNav';
import MobileShell from '../components/MobileShell';
import { branches } from '../data/mockData';

export default function BranchesPage() {
  const featured = branches[0];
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

      <section className="glass-card featured-branch">
        <div className="branch-image">🏢</div>
        <h2>{featured.name.toUpperCase()}</h2>
        <p>{featured.district}</p>
        <div className="metric-chip-row">
          <div className="metric-chip"><span>Хүлээх хугацаа</span><strong>{featured.waitTime}</strong></div>
          <div className="metric-chip"><span>Дүүргэлт</span><strong className="alert-text">{featured.occupancy}</strong></div>
        </div>
        <div className="icon-row"><span>⚔</span><span>🏊</span><span>🚘</span></div>
      </section>

      <section className="stack-list section-block no-top-gap">
        {branches.slice(1).map((branch) => (
          <article className="glass-card branch-mini" key={branch.id}>
            <div className="branch-mini-thumb">🏢</div>
            <div>
              <h3>{branch.name.toUpperCase()}</h3>
              <p>{branch.district.toUpperCase()}</p>
              <strong className={branch.status === 'open' ? 'success-text' : 'danger-text'}>
                {branch.status === 'open' ? '◉ ' : '⛔ '}
                {branch.note}
              </strong>
            </div>
          </article>
        ))}
      </section>

      <BottomNav />
    </MobileShell>
  );
}
