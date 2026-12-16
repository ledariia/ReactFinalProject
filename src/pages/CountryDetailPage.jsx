import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { fetchCountriesByCodes, fetchCountryByCode } from '../api/countries';
import { ErrorState } from '../components/ErrorState';
import { Loader } from '../components/Loader';
import {
  formatArea,
  formatCallingCode,
  formatCurrencies,
  formatDensity,
  formatLanguages,
  formatNumber,
  translateCapital,
  translateCountry,
  translateRegion,
} from '../utils/formatters';

export function CountryDetailPage({ favorites, onToggleFavorite, onShowOnMap }) {
  const { code } = useParams();
  const navigate = useNavigate();

  const [retryCount, setRetryCount] = useState(0);
  const [state, setState] = useState({
    loadedCode: null,
    country: null,
    borders: [],
    error: '',
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetails() {
      try {
        const countryData = await fetchCountryByCode(code, controller.signal);
        const borderList = await fetchCountriesByCodes(countryData.borders, controller.signal);

        setState({
          loadedCode: code,
          country: countryData,
          borders: borderList,
          error: '',
        });
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setState({
          loadedCode: code,
          country: null,
          borders: [],
          error: err.message || 'Не вдалося завантажити профіль країни.',
        });
      }
    }

    loadDetails();

    return () => {
      controller.abort();
    };
  }, [code, retryCount]);

  const isLoading = state.loadedCode !== code;
  const { country, borders, error } = state;

  useEffect(() => {
    if (country) {
      document.title = `GeoLens — ${translateCountry(country.name.common)}`;
    }
  }, [country]);

  function handleRetry() {
    setState({ loadedCode: null, country: null, borders: [], error: '' });
    setRetryCount((prev) => prev + 1);
  }

  if (isLoading) {
    return <Loader message={`Завантаження профілю країни (${code})...`} />;
  }

  if (error || !country) {
    return (
      <div className="detail-page">
        <div className="detail-page__nav">
          <button type="button" className="btn btn--ghost" onClick={() => navigate(-1)}>
            ← Назад
          </button>
          <Link to="/" className="btn btn--ghost">
            На карту
          </Link>
        </div>
        <ErrorState message={error} onRetry={handleRetry} />
      </div>
    );
  }

  const displayName = translateCountry(country.name.common);
  const isFavorite = favorites.includes(country.cca3);

  return (
    <article className="detail-page">
      <div className="detail-page__nav">
        <button type="button" className="btn btn--ghost" onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <div className="detail-page__nav-right">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => onShowOnMap(country.cca3)}
          >
            Показати на карті
          </button>
          <button
            type="button"
            className={`btn ${isFavorite ? 'btn--primary' : 'btn--ghost'}`}
            onClick={() => onToggleFavorite(country.cca3)}
          >
            {isFavorite ? '♥ В обраному' : '♡ Додати в обране'}
          </button>
        </div>
      </div>

      <div className="detail-hero">
        <div className="detail-hero__visuals">
          <img
            src={country.flags.svg || country.flags.png}
            alt={country.flags.alt || `Прапор ${displayName}`}
            className="detail-hero__flag"
          />
          {country.coatOfArms?.svg && (
            <div className="detail-hero__coat">
              <img src={country.coatOfArms.svg} alt={`Герб ${displayName}`} />
              <span>Герб</span>
            </div>
          )}
        </div>

        <div className="detail-hero__info">
          <span className="chip chip--active">{translateRegion(country.region)}</span>
          <h1 className="detail-hero__title">{displayName}</h1>
          <p className="detail-hero__official">
            {country.name.official} · ISO: {country.cca3}
          </p>

          <div className="detail-specs">
            <div className="detail-tile">
              <span className="detail-tile__label">Столиця</span>
              <strong className="detail-tile__value">{translateCapital(country.capital)}</strong>
            </div>
            <div className="detail-tile">
              <span className="detail-tile__label">Субрегіон</span>
              <strong className="detail-tile__value">{country.subregion || '—'}</strong>
            </div>
            <div className="detail-tile">
              <span className="detail-tile__label">Населення</span>
              <strong className="detail-tile__value">{formatNumber(country.population)}</strong>
            </div>
            <div className="detail-tile">
              <span className="detail-tile__label">Площа</span>
              <strong className="detail-tile__value">{formatArea(country.area)}</strong>
            </div>
            <div className="detail-tile">
              <span className="detail-tile__label">Густота населення</span>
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
            <div className="detail-tile">
              <span className="detail-tile__label">Член ООН</span>
              <strong className="detail-tile__value">{country.unMember ? 'Так' : 'Ні'}</strong>
            </div>
            <div className="detail-tile">
              <span className="detail-tile__label">Телефонний код</span>
              <strong className="detail-tile__value">{formatCallingCode(country.idd)}</strong>
            </div>
            <div className="detail-tile">
              <span className="detail-tile__label">Часові пояси</span>
              <strong className="detail-tile__value">
                {(country.timezones || []).slice(0, 3).join(', ') || '—'}
              </strong>
            </div>
            <div className="detail-tile">
              <span className="detail-tile__label">Домен</span>
              <strong className="detail-tile__value">
                {(country.tld || []).join(', ') || '—'}
              </strong>
            </div>
            <div className="detail-tile">
              <span className="detail-tile__label">Сторона руху</span>
              <strong className="detail-tile__value">
                {country.car?.side === 'left' ? 'Лівосторонній' : 'Правосторонній'}
              </strong>
            </div>
          </div>

          {country.maps?.googleMaps && (
            <a
              href={country.maps.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
            >
              Відкрити на Google Maps ↗
            </a>
          )}
        </div>
      </div>

      <section className="borders-section">
        <h2>Сусідні країни ({borders.length})</h2>
        {borders.length === 0 ? (
          <p className="borders-section__empty">
            Сухопутних кордонів немає (острівна держава або немає даних).
          </p>
        ) : (
          <div className="borders-grid">
            {borders.map((border) => (
              <Link key={border.cca3} to={`/country/${border.cca3}`} className="border-pill">
                <img
                  src={border.flags.svg || border.flags.png}
                  alt=""
                  className="border-pill__flag"
                />
                <span>{translateCountry(border.name.common)}</span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </article>
  );
}
