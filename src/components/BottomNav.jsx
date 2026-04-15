import { NavLink } from 'react-router-dom';

const items = [
  { to: '/home', icon: '⌂', label: 'Нүүр' },
  { to: '/branches', icon: '⌘', label: 'Салбар' },
  { to: '/exercises', icon: '⚔', label: 'Дасгал' },
  { to: '/me', icon: '👤', label: 'Профайл' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span>{item.icon}</span>
          <small>{item.label}</small>
        </NavLink>
      ))}
    </nav>
  );
}
