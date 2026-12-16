import {
  formatArea,
  formatCallingCode,
  formatCompactNumber,
  formatCurrencies,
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
          src={country.flags.svg}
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
          <span className="detail-tile__label">Валюта</span>
          <strong className="detail-tile__value">{formatCurrencies(country.currencies)}</strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Мови</span>
          <strong className="detail-tile__value">{formatLanguages(country.languages)}</strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Член ООН</span>
          <strong className="detail-tile__value">{country.unMember ? 'Так' : 'Ні'}</strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Тел. код</span>
          <strong className="detail-tile__value">{formatCallingCode(country.idd)}</strong>
        </div>
        <div className="detail-tile">
          <span className="detail-tile__label">Часовий пояс</span>
          <strong className="detail-tile__value">{country.timezones?.[0] || '—'}</strong>
        </div>
      </div>

      <div className="detail-borders">
        <span className="detail-tile__label">Сусідні країни (коди ISO)</span>
        <p className="detail-borders__list">
          {country.borders?.length ? country.borders.join(', ') : 'Острівна держава / немає даних'}
        </p>
      </div>

      <div className="detail-panel__actions">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => onToggleFavorite(country.cca3)}
        >
          {isFavorite ? '♥ Збережено в обране' : '♡ Додати в обране'}
        </button>

        {country.maps?.googleMaps && (
          <a
            href={country.maps.googleMaps}
            target="_blank"
            rel="noreferrer"
            className="btn btn--ghost"
          >
            Відкрити на Google Maps ↗
          </a>
        )}
      </div>
    </aside>
  );
}
