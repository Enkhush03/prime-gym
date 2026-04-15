import { useEffect, useState } from "react";
import QRCode from "qrcode";
import BottomNav from "../components/BottomNav";
import MobileShell from "../components/MobileShell";
import { memberApi } from "../services/api";
import { todayWorkout as hardcodedTodayWorkout } from "../data/mockData";

export default function HomePage() {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [qrImageUrl, setQrImageUrl] = useState("");
  const [qrLoading, setQrLoading] = useState(false);
  const [qrError, setQrError] = useState("");

  useEffect(() => {
    async function loadHome() {
      try {
        setLoading(true);
        const data = await memberApi.fetchHome();
        setHomeData(data);
      } catch (err) {
        setError(err.message || "Нүүр хуудасны мэдээлэл ачаалж чадсангүй");
      } finally {
        setLoading(false);
      }
    }

    loadHome();
  }, []);

  const workouts = hardcodedTodayWorkout;
  const announcements = homeData?.announcements || [];
  const memberName = homeData?.member?.name || "ГИШҮҮН";
  const weeklyStats = {
    caloriesBurned: 2840,
    streakDays: 5,
  };

  async function handleGenerateQrFromHome() {
    setQrError("");
    setQrLoading(true);

    try {
      const qrPayload = await memberApi.fetchQrToken();
      const dataUrl = await QRCode.toDataURL(qrPayload.token, {
        width: 220,
        margin: 1,
        color: {
          dark: "#1a0a00",
          light: "#ffefe7",
        },
      });
      setQrImageUrl(dataUrl);
    } catch (err) {
      setQrError(err.message || "QR үүсгэхэд алдаа гарлаа");
    } finally {
      setQrLoading(false);
    }
  }

  return (
    <MobileShell>
      <header className="top-brand-row">
        <div className="brand-avatar">🏋️</div>
        <div className="brand-title">PRIME GYM</div>
        <div className="header-action">🔔</div>
      </header>

      <section className="section-block welcome-block glass-card">
        <h1 className="welcome-copy">
          ТАВТАЙ МОРИЛ, <span>{memberName.toUpperCase()}</span>
        </h1>
        <div className="home-qr-area">
          <button
            className="primary-btn large-btn"
            onClick={handleGenerateQrFromHome}
            disabled={qrLoading}
          >
            {qrLoading ? "QR ҮҮСГЭЖ БАЙНА..." : "▣ БҮРТГЭЛ"}
          </button>
          {qrError ? <p className="danger-text">{qrError}</p> : null}
          {qrImageUrl ? (
            <div
              className="glass-card"
              style={{ padding: 10, display: "inline-block" }}
            >
              <img
                src={qrImageUrl}
                alt="Home QR"
                style={{ width: 180, height: 180, borderRadius: 12 }}
              />
            </div>
          ) : null}
        </div>
      </section>

      {loading ? <p className="subdued">Мэдээлэл ачаалж байна...</p> : null}
      {error ? <p className="danger-text">{error}</p> : null}

      <section className="section-block">
        <div className="mini-label">ӨНӨӨДРИЙН ДАСГАЛ</div>
        <div className="stack-list">
          {workouts.map((item) => (
            <article className="glass-card workout-item" key={item.id}>
              <div className="workout-thumb">{item.image || "🏋️"}</div>
              <div className="grow">
                <h3>{item.title}</h3>
                <div className="workout-meta">
                  <span>{item.sets || item.goal || "Хөтөлбөр"}</span>
                  <span>{item.reps || item.status || "Planned"}</span>
                </div>
              </div>
              <div
                className={`status-icon ${item.completed || item.status === "Completed" ? "done" : "play"}`}
              >
                {item.completed || item.status === "Completed" ? "◉" : "▶"}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-card stats-card">
        <h2>ДОЛОО ХОНОГИЙН ИДЭВХ</h2>
        <div className="stats-grid">
          <div className="stat-box">
            <strong>{weeklyStats.caloriesBurned}</strong>
            <span>КАЛОРИ ШАТААСАН</span>
          </div>
          <div className="stat-box">
            <strong>{weeklyStats.streakDays}</strong>
            <span>STREAK (ӨДӨР)</span>
          </div>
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
              <div className="announcement-tag">{item.type || "МЭДЭЭ"}</div>
              <p>{item.title || item.message}</p>
            </article>
          ))}
          {!loading && announcements.length === 0 ? (
            <p className="subdued">Шинэ зарлал алга байна.</p>
          ) : null}
        </div>
      </section>

      <BottomNav />
    </MobileShell>
  );
}
