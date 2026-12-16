import { CountryPreviewPanel } from '../components/CountryPreviewPanel';
import { WorldMap } from '../components/WorldMap';

export function MapPage({
  countries,
  selectedCountry,
  favorites,
  onSelectCountry,
  onToggleFavorite,
}) {
  return (
    <section className="map-layout">
      <WorldMap
        countries={countries}
        selectedCode={selectedCountry?.cca3 || ''}
        onSelectCountry={onSelectCountry}
      />
      <CountryPreviewPanel
        country={selectedCountry}
        isFavorite={selectedCountry ? favorites.includes(selectedCountry.cca3) : false}
        onToggleFavorite={onToggleFavorite}
      />
    </section>
  );
}
