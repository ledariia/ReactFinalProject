import { useEffect, useState } from 'react';
import { CountryList } from './components/CountryList';
import { CountryPreviewPanel } from './components/CountryPreviewPanel';
import { Sidebar } from './components/Sidebar';
import { TopSearchBar } from './components/TopSearchBar';
import { WorldMap } from './components/WorldMap';
import { mockCountries } from './data/mockCountries';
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
  const [activeView, setActiveView] = useState('map');
  const [selectedCode, setSelectedCode] = useState('UKR');
  const [favorites, setFavorites] = useState(readFavorites);
  const [searchQuery, setSearchQuery] = useState(
    () => localStorage.getItem(STORAGE_KEYS.search) || ''
  );
  const [selectedRegion, setSelectedRegion] = useState(
    () => localStorage.getItem(STORAGE_KEYS.region) || 'All'
  );
  const [sortBy, setSortBy] = useState(() => localStorage.getItem(STORAGE_KEYS.sort) || 'name-asc');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCountries = mockCountries
    .filter((country) => {
      const matchesRegion = selectedRegion === 'All' || country.region === selectedRegion;
      if (!normalizedQuery) {
        return matchesRegion;
      }

      const uaName = translateCountry(country.name.common).toLowerCase();
      const enName = country.name.common.toLowerCase();
      const uaCapital = translateCapital(country.capital).toLowerCase();
      const code = country.cca3.toLowerCase();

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
    mockCountries.find((country) => country.cca3 === selectedCode) ||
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
    const viewTitles = {
      map: 'Карта світу',
      catalog: 'Каталог країн',
      saved: 'Обране',
    };
    document.title = `GeoLens — ${viewTitles[activeView]} (${filteredCountries.length})`;
  }, [activeView, filteredCountries.length]);

  function handleToggleFavorite(code) {
    setFavorites((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  }

  function handleSelectCountryFromList(code) {
    setSelectedCode(code);
    setActiveView('map');
  }

  function handleResetFilters() {
    setSearchQuery('');
    setSelectedRegion('All');
    setSortBy('name-asc');
  }

  return (
    <div className="shell">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        favoritesCount={favorites.length}
      />

      <main className="workspace">
        <TopSearchBar
          searchQuery={searchQuery}
          selectedRegion={selectedRegion}
          shownCount={activeView === 'saved' ? savedCountries.length : filteredCountries.length}
          onSearchChange={setSearchQuery}
          onRegionChange={setSelectedRegion}
          onReset={handleResetFilters}
        />

        {activeView === 'map' && (
          <section className="map-layout">
            <WorldMap
              countries={filteredCountries}
              selectedCode={selectedCountry?.cca3 || ''}
              onSelectCountry={setSelectedCode}
            />
            <CountryPreviewPanel
              country={selectedCountry}
              isFavorite={selectedCountry ? favorites.includes(selectedCountry.cca3) : false}
              onToggleFavorite={handleToggleFavorite}
            />
          </section>
        )}

        {activeView === 'catalog' && (
          <CountryList
            title="Каталог країн"
            countries={filteredCountries}
            favorites={favorites}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onSelectOnMap={handleSelectCountryFromList}
            onToggleFavorite={handleToggleFavorite}
            onBackToMap={() => setActiveView('map')}
            onResetFilters={handleResetFilters}
          />
        )}

        {activeView === 'saved' && (
          <CountryList
            title="Обрані країни"
            countries={savedCountries}
            favorites={favorites}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onSelectOnMap={handleSelectCountryFromList}
            onToggleFavorite={handleToggleFavorite}
            onBackToMap={() => setActiveView('map')}
            onResetFilters={handleResetFilters}
          />
        )}
      </main>
    </div>
  );
}
