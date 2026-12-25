import catalog from "./games.json";

export const games = catalog;
export const featured = games[0];

export const languages = {
  en: {
    home: '/', games: 'Games', allGames: 'Browse games', review: 'App Review',
    label: 'Featured game', detail: 'View game', library: 'Game library',
    reviewNote: 'App Review information for Lazy Gamer iOS games.',
    illustration: 'Cover illustration', store: 'View on the App Store',
    siteDescription: 'Explore Lazy Gamer’s mobile games, including Rail Balance 3D Game and PAWZORBIT for iOS.',
    back: 'All games', skip: 'Skip to content', switchLabel: 'Türkçe', switchLang: 'tr',
    privacy: 'Privacy', privacyIndex: 'Privacy Policies', privacyPolicy: 'Privacy Policy', gameplay: 'Gameplay',
    gameplayNote: 'Gameplay captured from an earlier TestFlight build.',
  },
  tr: {
    home: '/tr/', games: 'Oyunlar', allGames: 'Oyunları keşfet', review: 'App Review',
    label: 'Öne çıkan oyun', detail: 'Oyunu incele', library: 'Oyun kataloğu',
    reviewNote: 'Lazy Gamer iOS oyunları için App Store inceleme bilgileri.',
    illustration: 'Kapak illüstrasyonu', store: 'App Store’da gör',
    siteDescription: 'Rail Balance 3D Game ve PAWZORBIT dahil, Lazy Gamer’ın mobil oyunlarını keşfet.',
    back: 'Tüm oyunlar', skip: 'İçeriğe geç', switchLabel: 'English', switchLang: 'en',
    privacy: 'Gizlilik', privacyIndex: 'Gizlilik Politikaları', privacyPolicy: 'Gizlilik Politikası', gameplay: 'Oynanış',
    gameplayNote: 'Bu kareler önceki bir TestFlight derlemesinden alındı.',
  },
};

export function gamePath(game, lang = 'en') {
  return `${languages[lang].home}games/${game.slug}/`;
}

export function reviewPath(game) {
  return `${gamePath(game)}review/`;
}

export function assetPath(path) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return path.startsWith('/') && !path.startsWith('//') ? `${basePath}${path}` : path;
}

export function gameParams(reviewOnly = false) {
  return games.filter(game => !reviewOnly || game.review).map(({ slug }) => ({ slug }));
}

export function gameForSlug(slug) {
  return games.find(game => game.slug === slug);
}
