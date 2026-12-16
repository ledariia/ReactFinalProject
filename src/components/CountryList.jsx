import { CountryCard } from './CountryCard';

export function CountryList({
  title,
  countries,
  favorites,
  sortBy,
  onSortChange,
  onSelectOnMap,
  onToggleFavorite,
  onBackToMap,
  onResetFilters,
}) {
  return (
    <section className="catalog-view">
      <div className="catalog-view__head">
        <div className="catalog-view__left">
          <button type="button" className="btn btn--ghost" onClick={onBackToMap}>
            ← Назад до карти
          </button>
          <h1 className="catalog-view__title">{title}</h1>
        </div>

        <div className="catalog-view__sort">
          <label htmlFor="sort-select" className="catalog-view__sort-label">
            Сортування:
          </label>
          <select
            id="sort-select"
            className="catalog-view__select"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="name-asc">За назвою (А → Я)</option>
            <option value="name-desc">За назвою (Я → А)</option>
            <option value="population-desc">За населенням</option>
            <option value="area-desc">За площею</option>
          </select>
        </div>
      </div>

      {countries.length === 0 ? (
        <div className="empty-state">
          <h2>Список порожній</h2>
          <p>Немає країн, що відповідають поточним фільтрам або списку обраного.</p>
          <div className="empty-state__actions">
            <button type="button" className="btn btn--primary" onClick={onBackToMap}>
              ← Повернутися на карту
            </button>
            <button type="button" className="btn btn--ghost" onClick={onResetFilters}>
              Скинути фільтри
            </button>
          </div>
        </div>
      ) : (
        <div className="country-grid">
          {countries.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
              isFavorite={favorites.includes(country.cca3)}
              onSelectOnMap={onSelectOnMap}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}
