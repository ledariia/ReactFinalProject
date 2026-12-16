import {
  formatArea,
  formatCompactNumber,
  translateCapital,
  translateCountry,
  translateRegion,
} from '../utils/formatters';

export function CountryCard({ country, isFavorite, onSelectOnMap, onToggleFavorite }) {
  const displayName = translateCountry(country.name.common);

  return (
    <article className="country-card">
      <div className="country-card__flag-wrap" onClick={() => onSelectOnMap(country.cca3)}>
        <img
          src={country.flags.svg}
          alt={country.flags.alt || `Прапор ${displayName}`}
          className="country-card__flag"
          loading="lazy"
        />
        <span className="country-card__badge">{translateRegion(country.region)}</span>
      </div>

      <div className="country-card__body">
        <div className="country-card__top">
          <div>
            <h2 className="country-card__title">{displayName}</h2>
            <p className="country-card__capital">Столиця: {translateCapital(country.capital)}</p>
          </div>
          <button
            type="button"
            className={`fav-btn fav-btn--sm ${isFavorite ? 'fav-btn--active' : ''}`}
            onClick={() => onToggleFavorite(country.cca3)}
            aria-label={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        </div>

        <div className="country-card__stats">
          <div>
            <span>Населення</span>
            <strong>{formatCompactNumber(country.population)}</strong>
          </div>
          <div>
            <span>Площа</span>
            <strong>{formatArea(country.area)}</strong>
          </div>
        </div>

        <button
          type="button"
          className="btn btn--ghost country-card__open"
          onClick={() => onSelectOnMap(country.cca3)}
        >
          Показати на карті →
        </button>
      </div>
    </article>
  );
}
