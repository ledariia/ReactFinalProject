import { Link, NavLink } from 'react-router';

export function Sidebar({ favoritesCount }) {
  const navItems = [
    { to: '/', label: 'Карта', icon: '🗺️', end: true },
    { to: '/catalog', label: 'Каталог', icon: '⊞' },
    { to: '/compare', label: 'Порівняння', icon: '⚖️' },
    { to: '/saved', label: 'Обране', icon: '🔖', badge: favoritesCount },
  ];

  return (
    <aside className="sidebar" aria-label="Головна навігація">
      <Link to="/" className="sidebar__brand" title="На головну (Карта)">
        <span className="sidebar__logo" aria-hidden="true">
          🌐
        </span>
        <span className="sidebar__brand-name">GeoLens</span>
      </Link>

      <nav className="sidebar__nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `sidebar__item ${isActive ? 'sidebar__item--active' : ''}`}
          >
            <span className="sidebar__icon" aria-hidden="true">
              {item.icon}
            </span>
            <span className="sidebar__label">{item.label}</span>
            {item.badge > 0 && <span className="sidebar__badge">{item.badge}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
