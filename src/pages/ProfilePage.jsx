import BottomNav from '../components/BottomNav';
import MobileShell from '../components/MobileShell';
import { attendanceCalendar, member, nutritionHints } from '../data/mockData';

export default function ProfilePage() {
  const days = Array.from({ length: 16 }, (_, idx) => idx + 1);

  return (
    <MobileShell>
      <header className="screen-header slim-header align-left">
        <div className="header-action">☰</div>
        <div className="screen-title brand-title">МИНИЙ ПРОФАЙЛ</div>
        <div className="header-action" />
      </header>

      <section className="profile-top">
        <div className="profile-avatar">🧑</div>
        <div className="pro-badge">PRO</div>
        <h1>{member.name.toUpperCase()}</h1>
        <p>Гишүүн • ID: {member.id}</p>
      </section>

      <section className="duo-stats">
        <div className="glass-card mini-stat"><span>ИРЦ</span><strong>{member.attendance}</strong></div>
        <div className="glass-card mini-stat"><span>STREAK</span><strong className="accent-text">{member.streak}</strong></div>
      </section>

      <section className="glass-card measure-card">
        <div className="section-title-row">
          <h2 className="section-title">БИЕИЙН ХЭМЖИЛТ</h2>
          <button className="ghost-chip">ШИНЭЧЛЭХ</button>
        </div>
        <div className="measure-grid">
          <article className="measure-item"><span>Жин</span><strong>{member.weight} кг</strong><small>Өмнөхөөс {member.weightDelta}</small></article>
          <article className="measure-item"><span>BMI</span><strong>{member.bmi}</strong><small>{member.bmiLabel}</small></article>
          <article className="measure-item glow"><span>Булчингийн масс</span><strong>{member.muscleMass} кг</strong><small>Өмнөхөөс {member.muscleDelta}</small></article>
        </div>
      </section>

      <section className="qr-card">
        <div className="qr-box">▦</div>
        <h3>QR БҮРТГЭЛ</h3>
        <p>Хичээлдээ ирсэн бол QR кодыг уншуулж бүртгүүлнэ үү</p>
        <button className="dark-pill">УНШУУЛАХ</button>
      </section>

      <section className="glass-card calendar-card">
        <div className="section-title-row">
          <h2 className="section-title">ИРЦИЙН ХУАНЛИ</h2>
          <span className="month-label">10-р сар</span>
        </div>
        <div className="weekday-row"><span>ДА</span><span>МЯ</span><span>ЛХ</span><span>ПҮ</span><span>БА</span><span>БЯ</span><span>НЯ</span></div>
        <div className="calendar-grid">
          {days.map((day) => (
            <div key={day} className={`day-cell ${attendanceCalendar.includes(day) ? 'checked' : ''} ${day === 8 || day === 9 ? 'light' : ''}`}>{day}</div>
          ))}
        </div>
      </section>

      <section className="stack-list section-block no-top-gap compact-bottom">
        <article className="glass-card option-card"><span>🏋️</span><div><h3>WORKOUT PLAN</h3><p>Таны хүчний бэлтгэлийн төлөвлөгөө</p></div><b>›</b></article>
        <article className="glass-card option-card"><span>🍽️</span><div><h3>DIET PLAN</h3><p>{nutritionHints.join(' · ')}</p></div><b>›</b></article>
      </section>

      <button className="logout-link">⇢ Log Out</button>
      <BottomNav />
    </MobileShell>
  );
}
