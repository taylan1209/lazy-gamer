import Link from 'next/link';
import { featured, languages, reviewPath } from '../lib/site.mjs';

function Brand({ home }) {
  return (
    <Link className="brand" href={home} aria-label="Lazy Gamer">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>lazy<span className="brand-accent">gamer.</span></span>
    </Link>
  );
}

export function SiteFrame({ lang, current, switchUrl, reviewUrl, children }) {
  const copy = languages[lang];
  const library = `${copy.home}#games`;
  const review = reviewUrl || reviewPath(featured);
  return (
    <>
      <a className="skip-link" href="#main">{copy.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Brand home={copy.home} />
          <nav aria-label={lang === 'tr' ? 'Ana menü' : 'Main navigation'}>
            <Link href={library} aria-current={current === 'games' ? 'page' : undefined}>{copy.games}</Link>
            <Link href={review} aria-current={current === 'review' ? 'page' : undefined}>{copy.review}</Link>
            {switchUrl && <Link className="locale" href={switchUrl} lang={copy.switchLang} hrefLang={copy.switchLang}>{copy.switchLabel}</Link>}
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand home={copy.home} />
          <Link href={library}>{copy.games}</Link>
          <Link href={review}>{copy.review}</Link>
          <Link href={`${copy.home}privacy/`}>{copy.privacy}</Link>
        </div>
      </footer>
    </>
  );
}
