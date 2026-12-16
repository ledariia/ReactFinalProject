import { Link } from 'react-router';
import {
  formatArea,
  formatCompactNumber,
  formatCurrencies,
  formatDensity,
  formatLanguages,
  translateCapital,
  translateCountry,
  translateRegion,
} from '../utils/formatters';

export function CountryPreviewPanel({ country, isFavorite, onToggleFavorite }) {
  if (!country) {
    return (
      <aside className="detail-panel detail-panel--empty">
        <p>Оберіть підсвічену країну на карті, щоб переглянути її параметри.</p>
      </aside>
    );
  }

  const displayName = translateCountry(country.name.common);

  return (
    <aside className="detail-panel" aria-label={`Інформація про ${displayName}`}>
      <div className="detail-panel__flag-box">
        <img
          src={country.flags.svg || country.flags.png}
          alt={country.flags.alt || `Прапор ${displayName}`}
          className="detail-panel__flag"
        />
      </div>

      <div className="detail-panel__head">
        <div>
          <h1 className="detail-panel__title">{displayName}</h1>
          <p className="detail-panel__subtitle">
            {country.name.official} · {translateRegion(country.region)}
          </p>
        </div>
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'fav-btn--active' : ''}`}
          onClick={() => onToggleFavorite(country.cca3)}
          aria-label={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
          title={isFavorite ? 'В обраному' : 'Додати в обране'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="detail-grid">
        <div className="detail-tile">
          <span className="detail-tile__label">Столиця</span>
          <strong className="detail-tile__value">{translateCapital(country.capital)}</strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Населення</span>
          <strong className="detail-tile__value">{formatCompactNumber(country.population)}</strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Площа</span>
          <strong className="detail-tile__value">{formatArea(country.area)}</strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Густота</span>
          <strong className="detail-tile__value">
            {formatDensity(country.population, country.area)}
          </strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Валюта</span>
          <strong className="detail-tile__value">{formatCurrencies(country.currencies)}</strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Мови</span>
          <strong className="detail-tile__value">{formatLanguages(country.languages)}</strong>
        </div>
      </div>

      <div className="detail-panel__actions">
        <Link to={`/country/${country.cca3}`} className="btn btn--primary">
          Відкрити повний профіль →
        </Link>

        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => onToggleFavorite(country.cca3)}
        >
          {isFavorite ? '♥ Збережено в обране' : '♡ Додати в обране'}
        </button>
      </div>
    </aside>
  );
}
