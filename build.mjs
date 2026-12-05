import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const games = JSON.parse(await readFile(join(root, 'src/games.json'), 'utf8'));
const featured = games[0];

const languages = {
  en: {
    home: '/', games: 'Games', allGames: 'Browse games', review: 'App Review',
    label: 'Featured game', detail: 'View game', library: 'Game library',
    reviewNote: 'App Review information for Rail Balance 3D Game.',
    illustration: 'Cover illustration', store: 'View on the App Store',
    siteDescription: 'Explore Lazy Gamer’s mobile games, including Rail Balance 3D Game for iOS.',
    back: 'All games', skip: 'Skip to content', switchLabel: 'Türkçe', switchLang: 'tr',
    privacy: 'Privacy', gameplay: 'Gameplay',
    gameplayNote: 'Gameplay captured from an earlier TestFlight build.',
  },
  tr: {
    home: '/tr/', games: 'Oyunlar', allGames: 'Oyunları keşfet', review: 'App Review',
    label: 'Öne çıkan oyun', detail: 'Oyunu incele', library: 'Oyun kataloğu',
    reviewNote: 'Rail Balance 3D Game için App Store inceleme bilgileri.',
    illustration: 'Kapak illüstrasyonu', store: 'App Store’da gör',
    siteDescription: 'Rail Balance 3D Game dahil, Lazy Gamer’ın mobil oyunlarını keşfet.',
    back: 'Tüm oyunlar', skip: 'İçeriğe geç', switchLabel: 'English', switchLang: 'en',
    privacy: 'Gizlilik', gameplay: 'Oynanış',
    gameplayNote: 'Bu kareler önceki bir TestFlight derlemesinden alındı.',
  },
};

function escapeHtml(value = '') {
  const characters = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, character => characters[character]);
}

function gamePath(game, lang = 'en') {
  return `${languages[lang].home}games/${game.slug}/`;
}

function reviewPath(game) {
  return `${gamePath(game)}review/`;
}

function brand(home) {
  return `<a class="brand" href="${home}" aria-label="Lazy Gamer"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>lazy<span class="brand-accent">gamer.</span></span></a>`;
}

function layout({ lang, title, description, content, switchUrl, current, robots = 'index,follow' }) {
  const copy = languages[lang];
  const languageLink = switchUrl
    ? `<a class="locale" href="${switchUrl}" lang="${copy.switchLang}" hreflang="${copy.switchLang}">${copy.switchLabel}</a>`
    : '';
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#0b1110">
  <meta name="robots" content="${robots}">
  <title>${escapeHtml(title)}</title>
  <link rel="stylesheet" href="/assets/site.css">
</head>
<body>
  <a class="skip-link" href="#main">${copy.skip}</a>
  <header class="site-header">
    <div class="shell header-inner">
      ${brand(copy.home)}
      <nav aria-label="${lang === 'tr' ? 'Ana menü' : 'Main navigation'}">
        <a href="${copy.home}#games"${current === 'games' ? ' aria-current="page"' : ''}>${copy.games}</a>
        <a href="${reviewPath(featured)}"${current === 'review' ? ' aria-current="page"' : ''}>${copy.review}</a>
        ${languageLink}
      </nav>
    </div>
  </header>
  <main id="main">
    ${content}
  </main>
  <footer class="site-footer">
    <div class="shell footer-inner">
      ${brand(copy.home)}
      <a href="${copy.home}#games">${copy.games}</a>
      <a href="${reviewPath(featured)}">${copy.review}</a>
      <a href="${copy.home}privacy/">${copy.privacy}</a>
    </div>
  </footer>
</body>
</html>`;
}

function cover(game, classes, { priority } = {}) {
  const loading = priority ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<img class="${classes}" src="${escapeHtml(game.cover)}" alt=""${loading} decoding="async">`;
}

function home(lang) {
  const copy = languages[lang];
  const cards = games.map(game => `
    <li>
      <a class="game-card" href="${gamePath(game, lang)}">
        <div class="card-media">${cover(game, 'card-image')}<span class="platform">${escapeHtml(game.platform)}</span></div>
        <div class="card-body"><h3>${escapeHtml(game.title)}</h3><span class="card-action">${copy.detail}</span></div>
      </a>
    </li>`).join('');

  return layout({
    lang,
    title: 'Lazy Gamer | Mobile Games',
    description: copy.siteDescription,
    switchUrl: languages[copy.switchLang].home,
    current: 'games',
    content: `<section class="hero">
      ${cover(featured, 'hero-image', { priority: true })}
      <div class="shell hero-content">
        <p class="eyebrow"><span></span>${copy.label}</p>
        <h1>${escapeHtml(featured.heroTitle[0])}<br><em>${escapeHtml(featured.heroTitle[1])}</em></h1>
        <p class="hero-summary">${escapeHtml(featured.summary[lang])}</p>
        <div class="actions">
          <a class="button button-primary" href="${gamePath(featured, lang)}">${copy.detail}</a>
          <a class="button button-ghost" href="#games">${copy.allGames}</a>
        </div>
      </div>
      <p class="cover-caption">${copy.illustration}</p>
    </section>
    <section class="shell library" id="games" aria-labelledby="games-heading">
      <div class="section-heading"><h2 id="games-heading">${copy.library}</h2><div></div></div>
      <ul class="game-grid">${cards}</ul>
    </section>
    <aside class="shell review-banner" aria-labelledby="review-heading">
      <div><h2 id="review-heading">App Store Review</h2><p>${copy.reviewNote}</p></div>
      <a class="button button-outline" href="${reviewPath(featured)}">${copy.review}</a>
    </aside>`,
  });
}

function gameplayGallery(game, lang) {
  if (!game.screenshots?.length) return '';
  const copy = languages[lang];
  return `<section class="gameplay" aria-labelledby="gameplay-heading">
    <div class="section-heading"><h2 id="gameplay-heading">${copy.gameplay}</h2><div></div></div>
    <p>${copy.gameplayNote}</p>
    <div class="screenshots">
      ${game.screenshots.map(shot => `<figure>
        <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt[lang])}" width="384" height="802" loading="lazy" decoding="async">
        <figcaption>${escapeHtml(shot.title)}</figcaption>
      </figure>`).join('')}
    </div>
  </section>`;
}

function gamePage(game, lang) {
  const copy = languages[lang];
  return layout({
    lang,
    title: `${game.title} | Lazy Gamer`,
    description: game.summary[lang],
    switchUrl: gamePath(game, copy.switchLang),
    content: `<article class="shell product">
      <a class="breadcrumb" href="${copy.home}#games">${copy.back}</a>
      <div class="product-grid">
        <div class="product-info">
          <p class="eyebrow"><span></span>${escapeHtml(game.platform)}</p>
          <h1>${escapeHtml(game.title)}</h1>
          <p class="hero-summary">${escapeHtml(game.summary[lang])}</p>
          <div class="actions">
            ${game.storeUrl ? `<a class="button button-primary" href="${escapeHtml(game.storeUrl)}">${copy.store}</a>` : ''}
            ${game.review ? `<a class="button ${game.storeUrl ? 'button-outline' : 'button-primary'}" href="${reviewPath(game)}">${copy.review}</a>` : ''}
          </div>
        </div>
        <figure class="product-art">
          ${cover(game, 'product-image', { priority: true })}
          <figcaption class="cover-caption">${copy.illustration}</figcaption>
        </figure>
      </div>
      ${gameplayGallery(game, lang)}
    </article>`,
  });
}

function recordingContent(recording) {
  if (!recording) return '';
  const url = escapeHtml(recording.url);
  const device = escapeHtml(`${recording.device} · ${recording.os} · Build ${recording.build}`);
  return `<p>${device}</p>${recording.url.startsWith('/')
    ? `<video controls preload="metadata" src="${url}" aria-label="App walkthrough"></video>`
    : ''}<p><a class="inline-link" href="${url}">Open the screen recording</a></p>`;
}

function reviewPage(game) {
  const review = game.review;
  const rows = [
    ['recording', 'Physical-device screen recording', recordingContent(review.recording),
      'A recording of the submitted build on a supported physical device is pending.'],
    ['purpose', 'Purpose and target audience', review.purposeAndAudience && `<p>${escapeHtml(review.purposeAndAudience)}</p>`,
      'The build-specific description, intended audience, and player benefit are pending confirmation.'],
    ['access', 'Setup and main features', review.accessSteps.length && review.accessRequirements
      ? `<ol>${review.accessSteps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol><p>${escapeHtml(review.accessRequirements)}</p>` : '',
      'The walkthrough, any required sample files, and the sign-in requirements are pending confirmation. Demo credentials, if required, are provided in App Store Connect.'],
    ['services', 'External services and tools', review.services && `<p>${escapeHtml(review.services)}</p>`,
      'The external services and tools used by the submitted build are pending confirmation.'],
    ['regions', 'Regional differences', review.regions && `<p>${escapeHtml(review.regions)}</p>`,
      'Feature and content availability across App Store regions is pending confirmation.'],
    ['rights', 'Authorizations and content rights', review.rights && `<p>${escapeHtml(review.rights)}</p>`,
      'Any applicable licensing or authorization details are pending confirmation. Supporting documents, when required, are provided in App Store Connect.'],
  ];
  const pending = rows.some(([, , content]) => !content);
  const sections = rows.map(([id, heading, content, fallback]) => `
    <section class="evidence" id="${id}" aria-labelledby="${id}-heading">
      <h2 id="${id}-heading">${heading}</h2>
      ${content || `<p>${fallback}</p>`}
    </section>`).join('');

  return layout({
    lang: 'en',
    title: `App Review | ${game.title} | Lazy Gamer`,
    description: `App Store App Review information for ${game.title}.`,
    robots: 'noindex,follow',
    current: 'review',
    content: `<article class="shell review-page">
      <a class="breadcrumb" href="${gamePath(game)}">${escapeHtml(game.title)}</a>
      <header class="review-head">
        <p class="eyebrow"><span></span>Apple App Store · Guideline 2.1</p>
        <h1>App Review</h1>
        <p class="review-game">${escapeHtml(game.title)} <span>${escapeHtml(game.platform)}</span></p>
        ${review.candidate ? `<p class="candidate">Review candidate ${escapeHtml(review.candidate)}</p>` : ''}
        ${pending ? '<p class="pending-note"><strong>Physical-device recording pending.</strong> The gameplay details below describe the review candidate.</p>' : ''}
      </header>
      <div class="review-layout">
        <nav class="review-nav" aria-label="On this page">
          ${rows.map(([id, heading]) => `<a href="#${id}">${heading}</a>`).join('')}
        </nav>
        <div class="evidence-list">${sections}</div>
      </div>
    </article>`,
  });
}

function privacyPage(lang) {
  const isTurkish = lang === 'tr';
  const copy = languages[lang];
  const sections = isTurkish ? [
    ['Uygulamanın kullandığı veriler', 'Rail Balance 3D Game’in iPhone ve iPad için 1.0.0 (13) derlemesi oyun ilerlemesini, puanları, kazanılan oyun içi para birimini ve ayarları cihazda tutar. Oyun bu bilgileri bölüm ilerlemesini, yerel rekorları ve tercihleri korumak için kullanır.'],
    ['Toplama ve paylaşım', 'Bu derleme oyun kayıtlarını veya kullanım verilerini geliştiriciye veya üçüncü taraflara göndermez. Oyuncu hesabı, reklam, analiz ve gerçek parayla oyun içi satın alma bu derlemede yer almaz. Oyun çevrimdışı çalışır.'],
    ['Saklama ve silme', 'Oyun verileri, uygulama cihazda kaldığı sürece uygulamanın yerel depolama alanında tutulur. Yerel kaydı silmek için iPhone veya iPad’de Uygulamayı Sil seçeneğini kullanabilirsiniz.'],
  ] : [
    ['Data the game uses', 'Rail Balance 3D Game for iPhone and iPad, version 1.0.0 (13), stores game progress, scores, earned in-game currency, and settings on the device. It uses this information to preserve chapter progress, local records, and preferences.'],
    ['Collection and sharing', 'This build does not send gameplay records or usage data to the developer or third parties. It has no player accounts, ads, analytics, or real-money in-app purchases. Core gameplay works offline.'],
    ['Retention and deletion', 'The app keeps game data in local app storage while it is installed. To remove the local save, use Delete App on your iPhone or iPad.'],
  ];
  const heading = isTurkish ? 'Gizlilik Politikası' : 'Privacy Policy';
  return layout({
    lang,
    title: `${heading} | Rail Balance 3D Game | Lazy Gamer`,
    description: isTurkish ? 'Rail Balance 3D Game’in iPhone ve iPad sürümü için gizlilik politikası.' : 'Privacy policy for Rail Balance 3D Game on iPhone and iPad.',
    switchUrl: `${languages[copy.switchLang].home}privacy/`,
    content: `<article class="shell review-page policy">
      <a class="breadcrumb" href="${gamePath(featured, lang)}">Rail Balance 3D Game</a>
      <header class="review-head"><h1>${heading}</h1><p class="candidate">Rail Balance 3D Game</p></header>
      ${sections.map(([title, body]) => `<section class="evidence"><h2>${title}</h2><p>${body}</p></section>`).join('')}
    </article>`,
  });
}

async function writePage(route, content) {
  const output = join(dist, route, 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, content);
}

await mkdir(dist, { recursive: true });
await cp(join(root, 'src/assets'), join(dist, 'assets'), { recursive: true });
for (const lang of Object.keys(languages)) {
  await writePage(languages[lang].home, home(lang));
  await writePage(`${languages[lang].home}privacy/`, privacyPage(lang));
  for (const game of games) {
    await writePage(gamePath(game, lang), gamePage(game, lang));
  }
}
for (const game of games) {
  if (game.review) await writePage(reviewPath(game), reviewPage(game));
}
