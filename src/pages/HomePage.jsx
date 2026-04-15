import BottomNav from '../components/BottomNav';
import MobileShell from '../components/MobileShell';
import { announcements, todayWorkout } from '../data/mockData';

export default function HomePage() {
  return (
    <MobileShell>
      <header className="top-brand-row">
        <div className="brand-avatar">🏋️</div>
        <div className="brand-title">PRIME GYM</div>
        <div className="header-action">🔔</div>
      </header>

      <section className="section-block welcome-block">
        <h1 className="welcome-copy">ТАВТАЙ МОРИЛ, <span>БАТ-ЭРДЭНЭ</span></h1>
        <button className="primary-btn large-btn">▣ БҮРТГЭЛ</button>
      </section>

      <section className="section-block">
        <div className="mini-label">ӨНӨӨДРИЙН ДАСГАЛ</div>
        <div className="stack-list">
          {todayWorkout.map((item) => (
            <article className="glass-card workout-item" key={item.id}>
              <div className="workout-thumb">{item.image}</div>
              <div className="grow">
                <h3>{item.title}</h3>
                <div className="workout-meta"><span>{item.sets}</span><span>{item.reps}</span></div>
              </div>
              <div className={`status-icon ${item.completed ? 'done' : 'play'}`}>{item.completed ? '◉' : '▶'}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-card stats-card">
        <h2>ДОЛОО ХОНОГИЙН ИДЭВХ</h2>
        <div className="stats-grid">
          <div className="stat-box"><strong>2,840</strong><span>КАЛОРИ ШАТААСАН</span></div>
          <div className="stat-box"><strong>2,840</strong><span>КАЛОРИ ШАТААСАН</span></div>
        </div>
        <div className="bars-row">
          <div className="bar warm" />
          <div className="bar soft" />
        </div>
      </section>

      <section className="section-block">
        <div className="mini-label">ЗАРЛАЛ</div>
        <div className="announcement-row">
          {announcements.map((item) => (
            <article className="announcement-card" key={item.id}>
              <div className="announcement-tag">{item.tag}</div>
              <p>{item.title}</p>
            </article>
          ))}
        </div>
      </section>

      <BottomNav />
    </MobileShell>
  );
}
