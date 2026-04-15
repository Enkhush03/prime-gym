export default function Header({ title, left = '☰', right = '🔔', brand = false }) {
  return (
    <header className="screen-header">
      <div className="header-action">{left}</div>
      <div className={brand ? 'screen-title brand-title' : 'screen-title'}>{title}</div>
      <div className="header-action">{right}</div>
    </header>
  );
}
