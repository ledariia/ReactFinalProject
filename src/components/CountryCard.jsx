import { Link } from 'react-router';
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
      <Link to={`/country/${country.cca3}`} className="country-card__flag-wrap">
        <img
          src={country.flags.svg || country.flags.png}
          alt={country.flags.alt || `Прапор ${displayName}`}
          className="country-card__flag"
          loading="lazy"
        />
        <span className="country-card__badge">{translateRegion(country.region)}</span>
      </Link>

      <div className="country-card__body">
        <div className="country-card__top">
          <div>
            <h2 className="country-card__title">
              <Link to={`/country/${country.cca3}`} className="country-card__link">
                {displayName}
              </Link>
            </h2>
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

        <div className="country-card__actions">
          <Link to={`/country/${country.cca3}`} className="btn btn--primary">
            Детальніше
          </Link>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => onSelectOnMap(country.cca3)}
          >
            На карті
          </button>
        </div>
      </div>
    </article>
  );
}
