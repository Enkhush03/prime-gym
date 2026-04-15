import { useEffect, useMemo, useState } from "react";
import BottomNav from "../components/BottomNav";
import MobileShell from "../components/MobileShell";
import { memberApi } from "../services/api";
import { exercises as hardcodedExercises } from "../data/mockData";

export default function ExercisesPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPrograms() {
      try {
        setLoading(true);
        const data = await memberApi.fetchWorkoutPrograms();
        setPrograms(data || []);
      } catch (err) {
        setError(err.message || "Дасгалын мэдээлэл ачаалж чадсангүй");
      } finally {
        setLoading(false);
      }
    }

    loadPrograms();
  }, []);

  const exercises = useMemo(
    () =>
      programs.map((program, index) => ({
        id: program.program_id,
        title: program.program_name,
        category: program.status || "Planned",
        duration:
          program.start_date && program.end_date
            ? `${program.start_date} → ${program.end_date}`
            : "Хугацаа тодорхойгүй",
        extra: program.goal || "Зорилго оруулаагүй",
        cover:
          index % 2 === 0
            ? "linear-gradient(160deg, rgba(255,138,91,.95), rgba(28,20,17,.2))"
            : "linear-gradient(160deg, rgba(86,207,255,.65), rgba(141,44,133,.55))",
        emoji: index % 2 === 0 ? "🏋️" : "💪",
      })),
    [programs],
  );

  const displayExercises = exercises.length ? exercises : hardcodedExercises;

  return (
    <MobileShell>
      <header className="screen-header slim-header">
        <div className="header-action">☰</div>
        <div className="screen-title brand-title">EXERCISES</div>
        <div className="header-action">⌕</div>
      </header>

      <div className="search-box">⌕ Дасгал хайх...</div>
      <div className="filter-row">
        <button className="filter active">БҮГД</button>
        <button className="filter">КАРДИО</button>
        <button className="filter">ХҮЧНИЙ</button>
        <button className="filter">СУНГАЛТ</button>
      </div>

      {loading ? <p className="subdued">Дасгал ачаалж байна...</p> : null}
      {error ? <p className="danger-text">{error}</p> : null}

      <section className="section-block no-top-gap">
        <h1 className="page-heading">Дасгалын Сан</h1>
        <div className="exercise-list">
          {displayExercises.map((exercise) => (
            <article
              key={exercise.id}
              className="exercise-card"
              style={{ background: exercise.cover }}
            >
              <div className="exercise-emoji">{exercise.emoji}</div>
              <div className="exercise-content">
                <h3>{exercise.title}</h3>
                <div className="exercise-meta">
                  <span>◔ {exercise.duration}</span>
                  <span>⌁ {exercise.extra}</span>
                </div>
              </div>
            </article>
          ))}
          {!loading && !error && exercises.length === 0 ? (
            <p className="subdued">
              Backend дээр дасгал байхгүй тул түр hardcoded дасгал харуулж
              байна.
            </p>
          ) : null}
        </div>
      </section>
      <BottomNav />
    </MobileShell>
  );
}
