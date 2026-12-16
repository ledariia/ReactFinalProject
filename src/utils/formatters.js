const COUNTRY_NAMES_UA = {
  Ukraine: 'Україна',
  Poland: 'Польща',
  Germany: 'Німеччина',
  France: 'Франція',
  Spain: 'Іспанія',
  Italy: 'Італія',
  Portugal: 'Португалія',
  'United Kingdom': 'Велика Британія',
  'United States': 'США',
  Canada: 'Канада',
  Japan: 'Японія',
  China: 'Китай',
  India: 'Індія',
  Brazil: 'Бразилія',
  Australia: 'Австралія',
  Egypt: 'Єгипет',
  Iceland: 'Ісландія',
  Norway: 'Норвегія',
  Sweden: 'Швеція',
  Switzerland: 'Швейцарія',
  Türkiye: 'Туреччина',
  'South Korea': 'Південна Корея',
  Mexico: 'Мексика',
  Argentina: 'Аргентина',
};

const CAPITAL_NAMES_UA = {
  Kyiv: 'Київ',
  Warsaw: 'Варшава',
  Berlin: 'Берлін',
  Paris: 'Париж',
  Madrid: 'Мадрид',
  Rome: 'Рим',
  Lisbon: 'Лісабон',
  London: 'Лондон',
  'Washington, D.C.': 'Вашингтон',
  Ottawa: 'Оттава',
  Tokyo: 'Токіо',
  Beijing: 'Пекін',
  'New Delhi': 'Нью-Делі',
  Brasília: 'Бразиліа',
  Canberra: 'Канберра',
  Cairo: 'Каїр',
  Reykjavik: 'Рейк’явік',
  Oslo: 'Осло',
  Stockholm: 'Стокгольм',
  Bern: 'Берн',
  Ankara: 'Анкара',
  Seoul: 'Сеул',
  'Mexico City': 'Мехіко',
  'Buenos Aires': 'Буенос-Айрес',
};

const REGION_NAMES_UA = {
  All: 'Усі',
  Europe: 'Європа',
  Asia: 'Азія',
  Africa: 'Африка',
  Americas: 'Америка',
  Oceania: 'Океанія',
  Antarctic: 'Антарктика',
};

export function translateCountry(commonName) {
  return COUNTRY_NAMES_UA[commonName] || commonName || '—';
}

export function translateCapital(capitalArray) {
  if (!Array.isArray(capitalArray) || capitalArray.length === 0) {
    return 'Немає столиці';
  }
  return capitalArray.map((cap) => CAPITAL_NAMES_UA[cap] || cap).join(', ');
}

export function translateRegion(region) {
  return REGION_NAMES_UA[region] || region || '—';
}

export function formatNumber(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '—';
  }
  return new Intl.NumberFormat('uk-UA').format(value);
}

export function formatCompactNumber(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '—';
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)} млн`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)} тис.`;
  }
  return String(value);
}

export function formatArea(area) {
  if (typeof area !== 'number' || Number.isNaN(area)) {
    return '—';
  }
  return `${formatNumber(Math.round(area))} км²`;
}

export function formatCurrencies(currencies) {
  if (!currencies) {
    return '—';
  }
  const entries = Object.entries(currencies);
  if (!entries.length) {
    return '—';
  }
  return entries
    .map(([code, info]) => (info.symbol ? `${code} (${info.symbol})` : `${info.name} (${code})`))
    .join(', ');
}

export function formatLanguages(languages) {
  if (!languages) {
    return '—';
  }
  const list = Object.values(languages);
  return list.length ? list.join(', ') : '—';
}

export function formatCallingCode(idd) {
  if (!idd?.root) {
    return '—';
  }
  const suffix = idd.suffixes?.length === 1 ? idd.suffixes[0] : '';
  return `${idd.root}${suffix}`;
}
export function formatDensity(population, area) {
  if (typeof population !== 'number' || typeof area !== 'number' || area <= 0) {
    return '—';
  }
  const density = population / area;
  return `${formatNumber(Number(density.toFixed(1)))} осіб/км²`;
}
