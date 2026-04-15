import BottomNav from '../components/BottomNav';
import MobileShell from '../components/MobileShell';
import { exercises } from '../data/mockData';

export default function ExercisesPage() {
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

      <section className="section-block no-top-gap">
        <h1 className="page-heading">Дасгалын Сан</h1>
        <div className="exercise-list">
          {exercises.map((exercise) => (
            <article key={exercise.id} className="exercise-card" style={{ background: exercise.cover }}>
              <div className="exercise-emoji">{exercise.emoji}</div>
              <div className="exercise-content">
                <h3>{exercise.title}</h3>
                <div className="exercise-meta"><span>◔ {exercise.duration}</span><span>⌁ {exercise.extra}</span></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <BottomNav />
    </MobileShell>
  );
}
