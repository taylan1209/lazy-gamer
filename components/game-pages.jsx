import Link from 'next/link';
import { assetPath, gamePath, languages, reviewPath } from '../lib/site.mjs';
import { getPrivacyPolicy, privacyPolicyPath } from '../lib/privacy-policies.mjs';
import { SiteFrame } from './site-frame';

function Cover({ game, className, priority = false }) {
  return <img className={className} src={assetPath(game.cover)} alt="" loading={priority ? undefined : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
}

export function HomePage({ games, lang }) {
  const copy = languages[lang];
  const featured = games[0];
  return (
    <SiteFrame lang={lang} current="games" switchUrl={languages[copy.switchLang].home}>
      <section className="hero">
        <Cover game={featured} className="hero-image" priority />
        <div className="shell hero-content">
          <p className="eyebrow"><span />{copy.label}</p>
          <h1>{featured.heroTitle[0]}<br /><em>{featured.heroTitle[1]}</em></h1>
          <p className="hero-summary">{featured.summary[lang]}</p>
          <div className="actions">
            <Link className="button button-primary" href={gamePath(featured, lang)}>{copy.detail}</Link>
            <a className="button button-ghost" href="#games">{copy.allGames}</a>
          </div>
        </div>
        <p className="cover-caption">{copy.illustration}</p>
      </section>
      <section className="shell library" id="games" aria-labelledby="games-heading">
        <div className="section-heading"><h2 id="games-heading">{copy.library}</h2><div /></div>
        <ul className="game-grid">
          {games.map(game => (
            <li key={game.slug}>
              <Link className="game-card" href={gamePath(game, lang)}>
                <div className="card-media"><Cover game={game} className="card-image" /><span className="platform">{game.platform}</span></div>
                <div className="card-body"><h3>{game.title}</h3><span className="card-action">{copy.detail}</span></div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <aside className="shell review-banner" aria-labelledby="review-heading">
        <div><h2 id="review-heading">App Store Review</h2><p>{copy.reviewNote}</p></div>
        <div className="review-banner-actions">
          {games.filter(game => game.review).map(game => (
            <Link className="button button-outline" key={game.slug} href={reviewPath(game)}>{game.title}</Link>
          ))}
        </div>
      </aside>
    </SiteFrame>
  );
}

function GameplayGallery({ game, lang }) {
  if (!game.screenshots?.length) return null;
  const copy = languages[lang];
  const note = game.gameplayNote?.[lang] ?? copy.gameplayNote;
  return (
    <section className="gameplay" aria-labelledby="gameplay-heading">
      <div className="section-heading"><h2 id="gameplay-heading">{copy.gameplay}</h2><div /></div>
      <p>{note}</p>
      <div className="screenshots">
        {game.screenshots.map(shot => (
          <figure key={shot.src}>
            <img src={assetPath(shot.src)} alt={shot.alt[lang]} width={shot.width ?? 384} height={shot.height ?? 802} loading="lazy" decoding="async" />
            <figcaption>{typeof shot.title === 'string' ? shot.title : shot.title[lang]}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function GamePage({ game, lang }) {
  const copy = languages[lang];
  return (
    <SiteFrame lang={lang} switchUrl={gamePath(game, copy.switchLang)} reviewUrl={game.review ? reviewPath(game) : undefined}>
      <article className="shell product">
        <Link className="breadcrumb" href={`${copy.home}#games`}>{copy.back}</Link>
        <div className="product-grid">
          <div className="product-info">
            <p className="eyebrow"><span />{game.platform}</p>
            <h1>{game.title}</h1>
            <p className="hero-summary">{game.summary[lang]}</p>
            <div className="actions">
              {game.storeUrl && <a className="button button-primary" href={game.storeUrl}>{copy.store}</a>}
              {game.review && <Link className={`button ${game.storeUrl ? 'button-outline' : 'button-primary'}`} href={reviewPath(game)}>{copy.review}</Link>}
              {getPrivacyPolicy(game.slug) && <Link className="button button-outline" href={privacyPolicyPath(game, lang)}>{copy.privacyPolicy}</Link>}
            </div>
          </div>
          <figure className="product-art">
            <Cover game={game} className="product-image" priority />
            <figcaption className="cover-caption">{copy.illustration}</figcaption>
          </figure>
        </div>
        <GameplayGallery game={game} lang={lang} />
      </article>
    </SiteFrame>
  );
}
