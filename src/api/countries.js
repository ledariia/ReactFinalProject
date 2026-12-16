import { translateCapital } from '../utils/capitalsUk';

const BASE_URL = 'https://countries.dev';

const regionNamesUk =
  typeof Intl !== 'undefined' && Intl.DisplayNames
    ? new Intl.DisplayNames(['uk'], { type: 'region' })
    : null;

const languageNamesUk =
  typeof Intl !== 'undefined' && Intl.DisplayNames
    ? new Intl.DisplayNames(['uk'], { type: 'language' })
    : null;

function capitalize(str) {
  if (!str) {
    return '';
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function translateCountryName(cca2, fallbackName) {
  if (!cca2 || !regionNamesUk) {
    return fallbackName;
  }

  try {
    const code = String(cca2).trim().toUpperCase();
    const translated = regionNamesUk.of(code);
    return translated && translated !== code ? translated : fallbackName;
  } catch {
    return fallbackName;
  }
}

function translateLanguageName(code, fallbackName) {
  if (!code || !languageNamesUk) {
    return fallbackName;
  }

  try {
    const normalizedCode = String(code).trim().toLowerCase();
    const translated = languageNamesUk.of(normalizedCode);
    if (translated && translated.toLowerCase() !== normalizedCode) {
      return capitalize(translated);
    }
    return fallbackName;
  } catch {
    return fallbackName;
  }
}

const PIG_FLAG_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
    <rect width="320" height="200" fill="#6b4f3a"/>
    <ellipse cx="160" cy="105" rx="64" ry="56" fill="#f9a8d4"/>
    <polygon points="105,68 92,32 132,52" fill="#f472b6"/>
    <polygon points="215,68 228,32 188,52" fill="#f472b6"/>
    <circle cx="136" cy="92" r="7" fill="#1e293b"/>
    <circle cx="184" cy="92" r="7" fill="#1e293b"/>
    <ellipse cx="160" cy="118" rx="28" ry="20" fill="#f472b6"/>
    <ellipse cx="150" cy="118" rx="5" ry="8" fill="#831843"/>
    <ellipse cx="170" cy="118" rx="5" ry="8" fill="#831843"/>
  </svg>`
)}`;

function createSvynaria(raw) {
  return {
    cca3: 'RUS',
    ccn3: '643',
    name: {
      common: 'Свинарія',
      official: 'Болотна Федерація Свинарія',
    },
    capital: ['Хлів-на-Болоті'],
    region: raw.region || 'Europe',
    subregion: 'Глибокі Болота',
    population: 0,
    area: typeof raw.area === 'number' ? raw.area : Number(raw.area) || 17098242,
    unMember: false,
    flags: {
      svg: PIG_FLAG_SVG,
      png: PIG_FLAG_SVG,
      alt: 'Прапор Свинарії',
    },
    coatOfArms: { svg: PIG_FLAG_SVG },
    currencies: { OINK: { name: 'Жолудь', symbol: '🌰' } },
    languages: { oink: 'Хрюкання' },
    idd: { root: '+0', suffixes: ['00'] },
    timezones: ['UTC+Болото'],
    tld: ['.oink'],
    borders: Array.isArray(raw.borders) ? raw.borders : [],
    car: { side: 'right' },
    maps: null,
  };
}

function normalizeCurrencies(currencies) {
  if (!currencies) {
    return {};
  }

  if (Array.isArray(currencies)) {
    return currencies.reduce((acc, item, index) => {
      const key = item.code || `CUR_${index}`;
      acc[key] = { name: item.name || key, symbol: item.symbol || '' };
      return acc;
    }, {});
  }

  return currencies;
}

function normalizeLanguages(languages) {
  if (!languages) {
    return {};
  }

  if (Array.isArray(languages)) {
    return languages.reduce((acc, item, index) => {
      const key = item.iso639_2 || item.iso639_1 || `lang_${index}`;
      const fallback = item.name || item.nativeName || key;
      const code = item.iso639_1 || item.iso639_2;
      acc[key] = translateLanguageName(code, fallback);
      return acc;
    }, {});
  }

  return Object.entries(languages).reduce((acc, [key, value]) => {
    acc[key] = translateLanguageName(key, value);
    return acc;
  }, {});
}

function normalizeCallingCode(raw) {
  if (raw.idd?.root) {
    return raw.idd;
  }

  const firstCode = Array.isArray(raw.callingCodes) ? raw.callingCodes.find(Boolean) : '';
  if (!firstCode) {
    return null;
  }

  return {
    root: `+${String(firstCode).replace(/^\+/, '')}`,
    suffixes: [''],
  };
}

function normalizeRegion(raw, code3) {
  const region = raw.region || '';
  if (code3 === 'ATA' || region === 'Polar' || region === 'Antarctic Ocean') {
    return 'Antarctic';
  }
  return region;
}

function normalizeMaps(raw, capitalList, commonName) {
  const mainCapital = capitalList[0];

  if (mainCapital) {
    const query = commonName ? `${mainCapital}, ${commonName}` : mainCapital;
    return {
      googleMaps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
    };
  }

  if (raw.maps?.googleMaps) {
    return raw.maps;
  }

  if (Array.isArray(raw.latlng) && raw.latlng.length === 2) {
    return {
      googleMaps: `https://www.google.com/maps/search/?api=1&query=${raw.latlng[0]},${raw.latlng[1]}`,
    };
  }

  if (commonName) {
    return {
      googleMaps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(commonName)}`,
    };
  }

  return null;
}

function normalizeCountry(raw) {
  const code2 = raw.cca2 || raw.alpha2Code || '';
  const code3 = raw.cca3 || raw.alpha3Code || '';
  const numCode = String(raw.ccn3 || raw.numericCode || '');

  if (code3 === 'RUS' || numCode === '643') {
    return createSvynaria(raw);
  }

  const rawCommonName = typeof raw.name === 'string' ? raw.name : raw.name?.common || '';
  const officialName =
    typeof raw.name === 'string' ? raw.nativeName || raw.name : raw.name?.official || rawCommonName;

  const commonName = translateCountryName(code2, rawCommonName);

  const rawCapitalList = Array.isArray(raw.capital)
    ? raw.capital.filter(Boolean)
    : raw.capital
      ? [raw.capital]
      : [];

  const capitalList = rawCapitalList.map(translateCapital);

  const flagFromString =
    typeof raw.flag === 'string' && raw.flag.startsWith('http') ? raw.flag : '';
  const flagSvg = raw.flags?.svg || flagFromString || raw.flags?.png || '';
  const flagPng = raw.flags?.png || flagSvg;

  return {
    cca3: code3,
    ccn3: raw.ccn3 || raw.numericCode || (code3 === 'ATA' ? '010' : ''),
    name: {
      common: commonName,
      official: officialName,
    },
    capital: capitalList,
    region: normalizeRegion(raw, code3),
    subregion: raw.subregion || '',
    population: typeof raw.population === 'number' ? raw.population : Number(raw.population) || 0,
    area: typeof raw.area === 'number' ? raw.area : Number(raw.area) || 0,
    unMember: typeof raw.unMember === 'boolean' ? raw.unMember : Boolean(raw.independent),
    flags: {
      svg: flagSvg,
      png: flagPng,
      alt: raw.flags?.alt || `Прапор ${commonName}`,
    },
    coatOfArms: raw.coatOfArms || null,
    currencies: normalizeCurrencies(raw.currencies),
    languages: normalizeLanguages(raw.languages),
    idd: normalizeCallingCode(raw),
    timezones: Array.isArray(raw.timezones) ? raw.timezones : [],
    tld: Array.isArray(raw.tld)
      ? raw.tld
      : Array.isArray(raw.topLevelDomain)
        ? raw.topLevelDomain
        : [],
    borders: Array.isArray(raw.borders) ? raw.borders : [],
    car: raw.car || null,
    maps: normalizeMaps(raw, rawCapitalList, rawCommonName),
  };
}

export async function fetchAllCountries(signal) {
  const response = await fetch(`${BASE_URL}/countries`, { signal });

  if (!response.ok) {
    throw new Error(`Помилка сервера (${response.status}): не вдалося завантажити список країн.`);
  }

  const payload = await response.json();
  const list = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.data)
      ? payload.data
      : null;

  if (!list) {
    throw new Error('API повернув неочікуваний формат даних замість списку країн.');
  }

  return list.map(normalizeCountry);
}

export async function fetchCountryByCode(code, signal) {
  const response = await fetch(`${BASE_URL}/alpha/${encodeURIComponent(code)}?full=true`, {
    signal,
  });

  if (response.status === 404 || response.status === 400) {
    throw new Error('Країну з таким кодом не знайдено.');
  }

  if (!response.ok) {
    throw new Error(`Помилка сервера (${response.status}): не вдалося завантажити дані країни.`);
  }

  const payload = await response.json();
  const raw = Array.isArray(payload) ? payload[0] : payload?.data || payload;

  if (!raw || (!raw.alpha3Code && !raw.cca3)) {
    throw new Error('Країну з таким кодом не знайдено.');
  }

  return normalizeCountry(raw);
}

export async function fetchCountriesByCodes(codes, signal) {
  if (!Array.isArray(codes) || codes.length === 0) {
    return [];
  }

  const results = await Promise.all(
    codes.map((code) =>
      fetchCountryByCode(code, signal).catch((err) => {
        if (err.name === 'AbortError') {
          throw err;
        }
        return null;
      })
    )
  );

  return results.filter(Boolean);
}
