import { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router';
import { fetchAllCountries } from './api/countries';
import { CountryList } from './components/CountryList';
import { ErrorState } from './components/ErrorState';
import { Loader } from './components/Loader';
import { Sidebar } from './components/Sidebar';
import { TopSearchBar } from './components/TopSearchBar';
import { ComparePage } from './pages/ComparePage';
import { CountryDetailPage } from './pages/CountryDetailPage';
import { MapPage } from './pages/MapPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { translateCapital, translateCountry } from './utils/formatters';

const STORAGE_KEYS = {
  favorites: 'geolens_favorites',
  search: 'geolens_search',
  region: 'geolens_region',
  sort: 'geolens_sort',
};

function readFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.favorites);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const [selectedCode, setSelectedCode] = useState('UKR');
  const [favorites, setFavorites] = useState(readFavorites);
  const [searchQuery, setSearchQuery] = useState(
    () => localStorage.getItem(STORAGE_KEYS.search) || ''
  );
  const [selectedRegion, setSelectedRegion] = useState(
    () => localStorage.getItem(STORAGE_KEYS.region) || 'All'
  );
  const [sortBy, setSortBy] = useState(() => localStorage.getItem(STORAGE_KEYS.sort) || 'name-asc');

  useEffect(() => {
    const controller = new AbortController();

    async function loadCountries() {
      try {
        const data = await fetchAllCountries(controller.signal);
        setCountries(data);
        setError('');
        setIsLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не вдалося завантажити каталог країн.');
        setIsLoading(false);
      }
    }

    loadCountries();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCountries = countries
    .filter((country) => {
      const matchesRegion = selectedRegion === 'All' || country.region === selectedRegion;
      if (!normalizedQuery) {
        return matchesRegion;
      }

      const uaName = translateCountry(country.name.common).toLowerCase();
      const enName = country.name.common.toLowerCase();
      const uaCapital = translateCapital(country.capital).toLowerCase();
      const code = (country.cca3 || '').toLowerCase();

      return (
        matchesRegion &&
        (uaName.includes(normalizedQuery) ||
          enName.includes(normalizedQuery) ||
          uaCapital.includes(normalizedQuery) ||
          code.includes(normalizedQuery))
      );
    })
    .sort((a, b) => {
      const nameA = translateCountry(a.name.common);
      const nameB = translateCountry(b.name.common);

      switch (sortBy) {
        case 'name-desc':
          return nameB.localeCompare(nameA, 'uk');
        case 'population-desc':
          return b.population - a.population;
        case 'area-desc':
          return b.area - a.area;
        case 'name-asc':
        default:
          return nameA.localeCompare(nameB, 'uk');
      }
    });

  const savedCountries = filteredCountries.filter((country) => favorites.includes(country.cca3));

  const selectedCountry =
    filteredCountries.find((country) => country.cca3 === selectedCode) ||
    countries.find((country) => country.cca3 === selectedCode) ||
    filteredCountries[0] ||
    null;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.search, searchQuery);
    localStorage.setItem(STORAGE_KEYS.region, selectedRegion);
    localStorage.setItem(STORAGE_KEYS.sort, sortBy);
  }, [searchQuery, selectedRegion, sortBy]);

  useEffect(() => {
    if (location.pathname === '/') {
      document.title = `GeoLens — Карта світу (${filteredCountries.length})`;
    } else if (location.pathname === '/catalog') {
      document.title = `GeoLens — Каталог (${filteredCountries.length})`;
    } else if (location.pathname === '/saved') {
      document.title = `GeoLens — Обране (${savedCountries.length})`;
    } else if (location.pathname === '/compare') {
      document.title = 'GeoLens — Порівняння країн';
    }
  }, [location.pathname, filteredCountries.length, savedCountries.length]);

  function handleRetryLoad() {
    setIsLoading(true);
    setError('');
    setRetryCount((prev) => prev + 1);
  }

  function handleToggleFavorite(code) {
    setFavorites((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  }

  function handleShowOnMap(code) {
    setSelectedCode(code);
    navigate('/');
  }

  function handleResetFilters() {
    setSearchQuery('');
    setSelectedRegion('All');
    setSortBy('name-asc');
  }

  const showTopBar = ['/', '/catalog', '/saved'].includes(location.pathname);

  return (
    <div className="shell">
      <Sidebar favoritesCount={favorites.length} />

      <main className="workspace">
        {showTopBar && (
          <TopSearchBar
            searchQuery={searchQuery}
            selectedRegion={selectedRegion}
            shownCount={
              location.pathname === '/saved' ? savedCountries.length : filteredCountries.length
            }
            onSearchChange={setSearchQuery}
            onRegionChange={setSelectedRegion}
            onReset={handleResetFilters}
          />
        )}

        <Routes>
          <Route
            path="/"
            element={
              isLoading ? (
                <Loader />
              ) : error ? (
                <ErrorState message={error} onRetry={handleRetryLoad} />
              ) : (
                <MapPage
                  countries={filteredCountries}
                  selectedCountry={selectedCountry}
                  favorites={favorites}
                  onSelectCountry={setSelectedCode}
                  onToggleFavorite={handleToggleFavorite}
                />
              )
            }
          />

          <Route
            path="/catalog"
            element={
              isLoading ? (
                <Loader />
              ) : error ? (
                <ErrorState message={error} onRetry={handleRetryLoad} />
              ) : (
                <CountryList
                  title="Каталог країн"
                  countries={filteredCountries}
                  favorites={favorites}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  onSelectOnMap={handleShowOnMap}
                  onToggleFavorite={handleToggleFavorite}
                  onResetFilters={handleResetFilters}
                />
              )
            }
          />

          <Route
            path="/saved"
            element={
              isLoading ? (
                <Loader />
              ) : error ? (
                <ErrorState message={error} onRetry={handleRetryLoad} />
              ) : (
                <CountryList
                  title="Обрані країни"
                  countries={savedCountries}
                  favorites={favorites}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  onSelectOnMap={handleShowOnMap}
                  onToggleFavorite={handleToggleFavorite}
                  onResetFilters={handleResetFilters}
                />
              )
            }
          />

          <Route
            path="/country/:code"
            element={
              <CountryDetailPage
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onShowOnMap={handleShowOnMap}
              />
            }
          />

          <Route
            path="/compare"
            element={
              isLoading ? (
                <Loader />
              ) : error ? (
                <ErrorState message={error} onRetry={handleRetryLoad} />
              ) : (
                <ComparePage countries={countries} />
              )
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
