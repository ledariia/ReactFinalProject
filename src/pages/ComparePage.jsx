import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  formatArea,
  formatCurrencies,
  formatDensity,
  formatLanguages,
  formatNumber,
  translateCapital,
  translateCountry,
  translateRegion,
} from '../utils/formatters';

export function ComparePage({ countries }) {
  const sortedOptions = useMemo(
    () =>
      [...countries].sort((a, b) =>
        translateCountry(a.name.common).localeCompare(translateCountry(b.name.common), 'uk')
      ),
    [countries]
  );

  const [codeA, setCodeA] = useState('UKR');
  const [codeB, setCodeB] = useState('POL');

  const countryA = countries.find((c) => c.cca3 === codeA) || sortedOptions[0];
  const countryB = countries.find((c) => c.cca3 === codeB) || sortedOptions[1];

  if (!countryA || !countryB) {
    return null;
  }

  const rows = [
    {
      label: 'Столиця',
      valA: translateCapital(countryA.capital),
      valB: translateCapital(countryB.capital),
    },
    {
      label: 'Регіон',
      valA: translateRegion(countryA.region),
      valB: translateRegion(countryB.region),
    },
    {
      label: 'Населення',
      valA: formatNumber(countryA.population),
      valB: formatNumber(countryB.population),
      winA: countryA.population > countryB.population,
      winB: countryB.population > countryA.population,
    },
    {
      label: 'Площа',
      valA: formatArea(countryA.area),
      valB: formatArea(countryB.area),
      winA: countryA.area > countryB.area,
      winB: countryB.area > countryA.area,
    },
    {
      label: 'Густота населення',
      valA: formatDensity(countryA.population, countryA.area),
      valB: formatDensity(countryB.population, countryB.area),
    },
    {
      label: 'Валюта',
      valA: formatCurrencies(countryA.currencies),
      valB: formatCurrencies(countryB.currencies),
    },
    {
      label: 'Мови',
      valA: formatLanguages(countryA.languages),
      valB: formatLanguages(countryB.languages),
    },
  ];

  return (
    <section className="compare-page">
      <div className="catalog-view__head">
        <div className="catalog-view__left">
          <Link to="/" className="btn btn--ghost">
            ← Назад до карти
          </Link>
          <h1 className="catalog-view__title">Порівняння країн</h1>
        </div>
      </div>

      <div className="compare-controls">
        <select
          className="catalog-view__select"
          value={countryA.cca3}
          onChange={(event) => setCodeA(event.target.value)}
          aria-label="Перша країна для порівняння"
        >
          {sortedOptions.map((c) => (
            <option key={c.cca3} value={c.cca3}>
              {translateCountry(c.name.common)}
            </option>
          ))}
        </select>

        <span className="compare-vs">VS</span>

        <select
          className="catalog-view__select"
          value={countryB.cca3}
          onChange={(event) => setCodeB(event.target.value)}
          aria-label="Друга країна для порівняння"
        >
          {sortedOptions.map((c) => (
            <option key={c.cca3} value={c.cca3}>
              {translateCountry(c.name.common)}
            </option>
          ))}
        </select>
      </div>

      <div className="compare-table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Показник</th>
              <th>
                <Link to={`/country/${countryA.cca3}`} className="compare-country-head">
                  <img src={countryA.flags.svg || countryA.flags.png} alt="" />
                  <span>{translateCountry(countryA.name.common)}</span>
                </Link>
              </th>
              <th>
                <Link to={`/country/${countryB.cca3}`} className="compare-country-head">
                  <img src={countryB.flags.svg || countryB.flags.png} alt="" />
                  <span>{translateCountry(countryB.name.common)}</span>
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th>{row.label}</th>
                <td className={row.winA ? 'compare-win' : ''}>{row.valA}</td>
                <td className={row.winB ? 'compare-win' : ''}>{row.valB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
