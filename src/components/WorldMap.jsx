import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { useMemo, useState } from 'react';
import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import { translateCountry } from '../utils/formatters';

const MAP_PALETTE = ['#4b9e96', '#d87a68', '#e2b268', '#6a8eae', '#6fa580', '#9f82b8'];

const projection = geoNaturalEarth1().scale(175).translate([480, 265]);
const pathGenerator = geoPath().projection(projection);
const WORLD_FEATURES = feature(worldAtlas, worldAtlas.objects.countries).features;

export function WorldMap({ countries, selectedCode, onSelectCountry }) {
  const [zoom, setZoom] = useState(1);
  const [hoveredName, setHoveredName] = useState('');

  const countryByCcn3 = useMemo(() => {
    const map = new Map();
    countries.forEach((country) => {
      if (country.ccn3) {
        map.set(String(country.ccn3).padStart(3, '0'), country);
      }
    });
    return map;
  }, [countries]);

  function handleZoomIn() {
    setZoom((prev) => Math.min(2.6, Number((prev + 0.35).toFixed(2))));
  }

  function handleZoomOut() {
    setZoom((prev) => Math.max(1, Number((prev - 0.35).toFixed(2))));
  }

  function handleZoomReset() {
    setZoom(1);
  }

  return (
    <div className="map-stage">
      {hoveredName && <div className="map-tooltip">{hoveredName}</div>}

      <svg
        viewBox="0 0 960 500"
        className="world-svg"
        role="img"
        aria-label="Інтерактивна карта світу"
      >
        <g transform={`translate(480, 250) scale(${zoom}) translate(-480, -250)`}>
          {WORLD_FEATURES.map((geo, index) => {
            const numericId = String(geo.id || '').padStart(3, '0');
            const matchedCountry = countryByCcn3.get(numericId);
            const isSelected = matchedCountry && matchedCountry.cca3 === selectedCode;

            let fillColor = '#1c2b3d';
            if (matchedCountry) {
              fillColor = isSelected
                ? '#0ea5e9'
                : MAP_PALETTE[Number(numericId || index) % MAP_PALETTE.length];
            }

            return (
              <path
                key={geo.id || index}
                d={pathGenerator(geo) || ''}
                fill={fillColor}
                className={`map-country ${matchedCountry ? 'map-country--active' : ''} ${
                  isSelected ? 'map-country--selected' : ''
                }`}
                onMouseEnter={() => {
                  if (matchedCountry) {
                    setHoveredName(translateCountry(matchedCountry.name.common));
                  }
                }}
                onMouseLeave={() => setHoveredName('')}
                onClick={() => {
                  if (matchedCountry) {
                    onSelectCountry(matchedCountry.cca3);
                  }
                }}
              />
            );
          })}
        </g>
      </svg>

      <div className="map-controls" aria-label="Керування масштабом карти">
        <button type="button" className="map-ctrl-btn" onClick={handleZoomIn} title="Збільшити">
          +
        </button>
        <button type="button" className="map-ctrl-btn" onClick={handleZoomOut} title="Зменшити">
          −
        </button>
        <button
          type="button"
          className="map-ctrl-btn"
          onClick={handleZoomReset}
          title="Скинути масштаб"
        >
          ⟲
        </button>
      </div>
    </div>
  );
}
