import { translateRegion } from '../utils/formatters';

const REGIONS = ['All', 'Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'Antarctic'];

export function TopSearchBar({
  searchQuery,
  selectedRegion,
  shownCount,
  onSearchChange,
  onRegionChange,
  onReset,
}) {
  const hasFilters = searchQuery.trim() !== '' || selectedRegion !== 'All';

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form className="topbar" onSubmit={handleSubmit}>
      <div className="topbar__search-wrap">
        <span className="topbar__search-icon" aria-hidden="true">
          ⌕
        </span>
        <input
          type="text"
          className="topbar__input"
          placeholder="Пошук країни, столиці або коду (UKR)..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Пошук країни або столиці"
        />
        {hasFilters && (
          <button type="button" className="topbar__clear" onClick={onReset} title="Скинути фільтри">
            ✕
          </button>
        )}
      </div>

      <div className="topbar__chips" role="group" aria-label="Фільтр за регіонами">
        {REGIONS.map((region) => (
          <button
            key={region}
            type="button"
            className={`chip ${selectedRegion === region ? 'chip--active' : ''}`}
            onClick={() => onRegionChange(region)}
          >
            {translateRegion(region)}
          </button>
        ))}
      </div>

      <span className="topbar__counter">{shownCount} країн</span>
    </form>
  );
}
