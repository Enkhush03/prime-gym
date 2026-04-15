import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "qrcode";
import BottomNav from "../components/BottomNav";
import MobileShell from "../components/MobileShell";
import { memberApi } from "../services/api";

export default function ProfilePage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [measurements, setMeasurements] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [workoutPrograms, setWorkoutPrograms] = useState([]);
  const [dietPlan, setDietPlan] = useState(null);
  const [qrImageUrl, setQrImageUrl] = useState("");
  const [qrLoading, setQrLoading] = useState(false);
  const [qrError, setQrError] = useState("");
  const [showMeasureForm, setShowMeasureForm] = useState(false);
  const [savingMeasurement, setSavingMeasurement] = useState(false);
  const [measurementError, setMeasurementError] = useState("");
  const [measurementForm, setMeasurementForm] = useState({
    weightKg: "",
    heightCm: "",
    bodyFatPercent: "",
    muscleMassKg: "",
    bmi: "",
    notes: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfileData() {
      try {
        setLoading(true);
        const [profileData, measurementData, attendanceData, workoutData] =
          await Promise.all([
            memberApi.fetchProfile(),
            memberApi.fetchMeasurements(),
            memberApi.fetchAttendance(),
            memberApi.fetchWorkoutPrograms(),
          ]);

        let fetchedDietPlan = null;
        try {
          fetchedDietPlan = await memberApi.fetchDietPlan();
        } catch {
          fetchedDietPlan = profileData?.dietPlan || null;
        }

        setProfile(profileData);
        setMeasurements(measurementData || []);
        setAttendance(attendanceData || []);
        setWorkoutPrograms(workoutData || []);
        setDietPlan(fetchedDietPlan || profileData?.dietPlan || null);

        const latestMeasurement =
          (measurementData && measurementData[0]) ||
          profileData?.latestMeasurement;
        if (latestMeasurement) {
          setMeasurementForm((prev) => ({
            ...prev,
            weightKg: latestMeasurement.weight_kg ?? "",
            heightCm: latestMeasurement.height_cm ?? "",
            bodyFatPercent: latestMeasurement.body_fat_percent ?? "",
            muscleMassKg: latestMeasurement.muscle_mass_kg ?? "",
            bmi: latestMeasurement.bmi ?? "",
            notes: latestMeasurement.notes || "",
          }));
        }
      } catch (err) {
        setError(err.message || "Профайлын мэдээлэл ачаалж чадсангүй");
      } finally {
        setLoading(false);
      }
    }

    loadProfileData();
  }, []);

  function toNumberOrNull(value) {
    if (value === "" || value === null || value === undefined) return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  async function handleMeasurementSubmit(e) {
    e.preventDefault();
    setMeasurementError("");
    setSavingMeasurement(true);

    try {
      const nowDate = new Date().toISOString().slice(0, 10);
      const payload = {
        weightKg: toNumberOrNull(measurementForm.weightKg),
        heightCm: toNumberOrNull(measurementForm.heightCm),
        bodyFatPercent: toNumberOrNull(measurementForm.bodyFatPercent),
        muscleMassKg: toNumberOrNull(measurementForm.muscleMassKg),
        bmi: toNumberOrNull(measurementForm.bmi),
        notes: measurementForm.notes || null,
      };

      const result = await memberApi.updateMeasurements(payload);
      const insertedMeasurement = result?.measurement || result;
      const generatedDietPlan = result?.dietPlan || null;

      const fallbackMeasurement = {
        measurement_id: `local-${Date.now()}`,
        measurement_date: nowDate,
        weight_kg: payload.weightKg,
        height_cm: payload.heightCm,
        body_fat_percent: payload.bodyFatPercent,
        muscle_mass_kg: payload.muscleMassKg,
        bmi: payload.bmi,
        notes: payload.notes,
      };

      const nextMeasurement =
        insertedMeasurement && typeof insertedMeasurement === "object"
          ? insertedMeasurement
          : fallbackMeasurement;

      setMeasurements((prev) => [nextMeasurement, ...prev]);
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              latestMeasurement: nextMeasurement,
            }
          : prev,
      );

      try {
        const latestList = await memberApi.fetchMeasurements();
        if (Array.isArray(latestList) && latestList.length > 0) {
          setMeasurements(latestList);
          setProfile((prev) =>
            prev
              ? {
                  ...prev,
                  latestMeasurement: latestList[0],
                }
              : prev,
          );
        }
      } catch {
        // Keep optimistic data if refresh fails.
      }

      if (generatedDietPlan) {
        setDietPlan(generatedDietPlan);
      }
      setShowMeasureForm(false);
    } catch (err) {
      setMeasurementError(err.message || "Хэмжилт шинэчлэхэд алдаа гарлаа");
    } finally {
      setSavingMeasurement(false);
    }
  }

  async function handleGenerateQr() {
    setQrError("");
    setQrLoading(true);

    try {
      const qrPayload = await memberApi.fetchQrToken(
        profile?.branch_id || undefined,
      );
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

  function handleLogout() {
    localStorage.removeItem("authToken");
    localStorage.removeItem("memberId");
    sessionStorage.clear();
    navigate("/login", { replace: true });
  }

  const latest = measurements[0] || profile?.latestMeasurement || null;

  const attendanceThisMonth = useMemo(() => {
    const now = new Date();
    return attendance.filter((item) => {
      const d = new Date(item.check_in_time);
      return (
        d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
      );
    }).length;
  }, [attendance]);

  const streakDays = useMemo(() => {
    const uniqueDays = [
      ...new Set(
        attendance.map((item) =>
          new Date(item.check_in_time).toISOString().slice(0, 10),
        ),
      ),
    ];
    let streak = 0;
    const cursor = new Date();

    while (true) {
      const key = cursor.toISOString().slice(0, 10);
      if (uniqueDays.includes(key)) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
        continue;
      }
      break;
    }

    return streak;
  }, [attendance]);

  const monthMeta = useMemo(() => {
    const now = new Date();
    const totalDays = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
    ).getDate();
    const checkedDays = new Set(
      attendance
        .map((item) => new Date(item.check_in_time))
        .filter(
          (d) =>
            d.getMonth() === now.getMonth() &&
            d.getFullYear() === now.getFullYear(),
        )
        .map((d) => d.getDate()),
    );
    return {
      totalDays,
      checkedDays,
      label: `${now.getMonth() + 1}-р сар`,
    };
  }, [attendance]);

  const days = Array.from({ length: monthMeta.totalDays }, (_, idx) => idx + 1);
  const nutritionHints = dietPlan?.mealPlan?.length
    ? dietPlan.mealPlan
    : workoutPrograms
        .map((item) => item.goal)
        .filter(Boolean)
        .slice(0, 3);

  return (
    <MobileShell>
      <header className="screen-header slim-header align-left">
        <div className="header-action">☰</div>
        <div className="screen-title brand-title">МИНИЙ ПРОФАЙЛ</div>
        <div className="header-action" />
      </header>

      {loading ? <p className="subdued">Профайл ачаалж байна...</p> : null}
      {error ? <p className="danger-text">{error}</p> : null}

      <section className="profile-top">
        <div className="profile-avatar">🧑</div>
        <div className="pro-badge">PRO</div>
        <h1>
          {`${profile?.first_name || ""} ${profile?.last_name || ""}`
            .trim()
            .toUpperCase() || "MEMBER"}
        </h1>
        <p>Гишүүн • ID: {profile?.member_code || "-"}</p>
      </section>

      <section className="duo-stats">
        <div className="glass-card mini-stat">
          <span>ИРЦ</span>
          <strong>{attendanceThisMonth}</strong>
        </div>
        <div className="glass-card mini-stat">
          <span>STREAK</span>
          <strong className="accent-text">{streakDays} хоног</strong>
        </div>
      </section>

      <section className="glass-card measure-card">
        <div className="section-title-row">
          <h2 className="section-title">БИЕИЙН ХЭМЖИЛТ</h2>
          <button
            className="ghost-chip"
            onClick={() => setShowMeasureForm((prev) => !prev)}
          >
            {showMeasureForm ? "ХААХ" : "ШИНЭЧЛЭХ"}
          </button>
        </div>
        {showMeasureForm ? (
          <form className="stack-list" onSubmit={handleMeasurementSubmit}>
            <label className="input-row">
              <span>Жин (kg)</span>
              <input
                type="number"
                step="0.1"
                value={measurementForm.weightKg}
                onChange={(e) =>
                  setMeasurementForm((prev) => ({
                    ...prev,
                    weightKg: e.target.value,
                  }))
                }
              />
            </label>
            <label className="input-row">
              <span>Өндөр (cm)</span>
              <input
                type="number"
                step="0.1"
                value={measurementForm.heightCm}
                onChange={(e) =>
                  setMeasurementForm((prev) => ({
                    ...prev,
                    heightCm: e.target.value,
                  }))
                }
              />
            </label>
            <label className="input-row">
              <span>Өөх (% )</span>
              <input
                type="number"
                step="0.1"
                value={measurementForm.bodyFatPercent}
                onChange={(e) =>
                  setMeasurementForm((prev) => ({
                    ...prev,
                    bodyFatPercent: e.target.value,
                  }))
                }
              />
            </label>
            <label className="input-row">
              <span>Булчингийн масс (kg)</span>
              <input
                type="number"
                step="0.1"
                value={measurementForm.muscleMassKg}
                onChange={(e) =>
                  setMeasurementForm((prev) => ({
                    ...prev,
                    muscleMassKg: e.target.value,
                  }))
                }
              />
            </label>
            <label className="input-row">
              <span>BMI</span>
              <input
                type="number"
                step="0.1"
                value={measurementForm.bmi}
                onChange={(e) =>
                  setMeasurementForm((prev) => ({
                    ...prev,
                    bmi: e.target.value,
                  }))
                }
              />
            </label>
            <label className="input-row">
              <span>Тэмдэглэл</span>
              <input
                type="text"
                value={measurementForm.notes}
                onChange={(e) =>
                  setMeasurementForm((prev) => ({
                    ...prev,
                    notes: e.target.value,
                  }))
                }
              />
            </label>
            {measurementError ? (
              <p className="danger-text">{measurementError}</p>
            ) : null}
            <button
              className="primary-btn"
              type="submit"
              disabled={savingMeasurement}
            >
              {savingMeasurement ? "Хадгалж байна..." : "Хадгалах"}
            </button>
          </form>
        ) : null}
        {latest ? (
          <div className="measure-grid">
            <article className="measure-item">
              <span>Жин</span>
              <strong>{latest?.weight_kg ?? "-"} кг</strong>
              <small>Сүүлийн шинэчлэлт</small>
            </article>
            <article className="measure-item">
              <span>BMI</span>
              <strong>{latest?.bmi ?? "-"}</strong>
              <small>{latest?.measurement_date || "-"}</small>
            </article>
            <article className="measure-item glow">
              <span>Булчингийн масс</span>
              <strong>{latest?.muscle_mass_kg ?? "-"} кг</strong>
              <small>Бодит өгөгдөл</small>
            </article>
          </div>
        ) : (
          <div className="measure-grid">
            <article className="measure-item">
              <span>АНХААРУУЛГА</span>
              <strong>Body measurement оруулна уу</strong>
              <small>"ШИНЭЧЛЭХ" товч дээр дарж хэмжилтээ оруулна уу.</small>
            </article>
          </div>
        )}
      </section>

      <section className="qr-card">
        <div className="qr-box">
          {qrImageUrl ? (
            <img
              src={qrImageUrl}
              alt="Check-in QR"
              style={{ width: 180, height: 180, borderRadius: 12 }}
            />
          ) : (
            "▦"
          )}
        </div>
        <h3>QR БҮРТГЭЛ</h3>
        <p>Хичээлдээ ирсэн бол QR кодыг уншуулж бүртгүүлнэ үү</p>
        {qrError ? <p className="danger-text">{qrError}</p> : null}
        <button
          className="dark-pill"
          onClick={handleGenerateQr}
          disabled={qrLoading}
        >
          {qrLoading ? "Үүсгэж байна..." : "УНШУУЛАХ"}
        </button>
      </section>

      <section className="glass-card calendar-card">
        <div className="section-title-row">
          <h2 className="section-title">ИРЦИЙН ХУАНЛИ</h2>
          <span className="month-label">{monthMeta.label}</span>
        </div>
        <div className="weekday-row">
          <span>ДА</span>
          <span>МЯ</span>
          <span>ЛХ</span>
          <span>ПҮ</span>
          <span>БА</span>
          <span>БЯ</span>
          <span>НЯ</span>
        </div>
        <div className="calendar-grid">
          {days.map((day) => (
            <div
              key={day}
              className={`day-cell ${monthMeta.checkedDays.has(day) ? "checked" : ""}`}
            >
              {day}
            </div>
          ))}
        </div>
      </section>

      <section className="stack-list section-block no-top-gap compact-bottom">
        <article className="glass-card option-card">
          <span>🏋️</span>
          <div>
            <h3>WORKOUT PLAN</h3>
            <p>Таны хүчний бэлтгэлийн төлөвлөгөө</p>
          </div>
          <b>›</b>
        </article>
        <article
          className="glass-card option-card"
          role="button"
          onClick={() => navigate("/me/diet-plan")}
        >
          <span>🍽️</span>
          <div>
            <h3>DIET PLAN</h3>
          </div>
          <b>›</b>
        </article>
      </section>

      <button className="logout-link" onClick={handleLogout}>
        ⇢ Log Out
      </button>
      <BottomNav />
    </MobileShell>
  );
}
