import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { useMemo, useState } from 'react';
import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import { translateCountry } from '../utils/formatters';

const MAP_PALETTE = ['#4b9e96', '#d87a68', '#e2b268', '#6a8eae', '#6fa580', '#9f82b8'];

const projection = geoNaturalEarth1().scale(175).translate([480, 265]);
const pathGenerator = geoPath().projection(projection);
const WORLD_FEATURES = feature(worldAtlas, worldAtlas.objects.countries).features;
const SVYNARIA_POS = projection([95, 63]);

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

  const hasSvynaria = countryByCcn3.has('643');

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
              if (isSelected) {
                fillColor = '#0ea5e9';
              } else if (matchedCountry.cca3 === 'RUS') {
                fillColor = '#f472b6';
              } else {
                fillColor = MAP_PALETTE[Number(numericId || index) % MAP_PALETTE.length];
              }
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

          {hasSvynaria && SVYNARIA_POS && (
            <g transform={`translate(${SVYNARIA_POS[0]}, ${SVYNARIA_POS[1]})`} pointerEvents="none">
              <polygon points="-16,-10 -22,-22 -7,-16" fill="#ec4899" />
              <polygon points="16,-10 22,-22 7,-16" fill="#ec4899" />
              <ellipse
                cx="0"
                cy="0"
                rx="20"
                ry="17"
                fill="#fbcfe8"
                stroke="#9d174d"
                strokeWidth="1.2"
              />
              <circle cx="-7" cy="-4" r="2.2" fill="#1e293b" />
              <circle cx="7" cy="-4" r="2.2" fill="#1e293b" />
              <ellipse
                cx="0"
                cy="4"
                rx="9"
                ry="6.5"
                fill="#f472b6"
                stroke="#9d174d"
                strokeWidth="0.9"
              />
              <ellipse cx="-3.2" cy="4" rx="1.6" ry="2.6" fill="#831843" />
              <ellipse cx="3.2" cy="4" rx="1.6" ry="2.6" fill="#831843" />
            </g>
          )}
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
