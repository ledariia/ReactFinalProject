export function Sidebar({ activeView, onSelectView, favoritesCount }) {
  const navItems = [
    { id: 'map', label: 'Карта', icon: '🗺️' },
    { id: 'catalog', label: 'Каталог', icon: '⊞' },
    { id: 'saved', label: 'Обране', icon: '🔖', badge: favoritesCount },
  ];

  return (
    <aside className="sidebar" aria-label="Головна навігація">
      <button
        type="button"
        className="sidebar__brand"
        onClick={() => onSelectView('map')}
        title="На головну (Карта)"
      >
        <span className="sidebar__logo" aria-hidden="true">
          🌐
        </span>
        <span className="sidebar__brand-name">GeoLens</span>
      </button>

      <nav className="sidebar__nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar__item ${activeView === item.id ? 'sidebar__item--active' : ''}`}
            onClick={() => onSelectView(item.id)}
          >
            <span className="sidebar__icon" aria-hidden="true">
              {item.icon}
            </span>
            <span className="sidebar__label">{item.label}</span>
            {item.badge > 0 && <span className="sidebar__badge">{item.badge}</span>}
          </button>
        ))}
      </nav>
    </aside>
  );
}
