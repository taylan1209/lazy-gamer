import Link from 'next/link';
import { notFound } from 'next/navigation';
import { gamePath, languages, reviewPath } from '../lib/site.mjs';
import { gamesWithPolicies, getPrivacyPolicy, privacyIndexPath, privacyPolicyPath } from '../lib/privacy-policies.mjs';
import { SiteFrame } from './site-frame';

export function PrivacyIndex({ lang }) {
  const copy = languages[lang];
  return (
    <SiteFrame lang={lang} switchUrl={privacyIndexPath(copy.switchLang)}>
      <article className="shell review-page policy">
        <header className="review-head"><h1>{copy.privacyIndex}</h1></header>
        <ul className="privacy-catalog">
          {gamesWithPolicies.map(game => (
            <li key={game.slug}>
              <Link className="privacy-entry" href={privacyPolicyPath(game, lang)}>
                <div><h2>{game.title}</h2><p>{game.platform}</p></div>
                <span>{copy.privacyPolicy}</span>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </SiteFrame>
  );
}

export function privacyParams() {
  return gamesWithPolicies.map(({ slug }) => ({ slug }));
}

function gameWithPolicy(slug) {
  const game = gamesWithPolicies.find(item => item.slug === slug);
  if (!game) notFound();
  return game;
}

export async function privacyMetadata(params, lang) {
  const { slug } = await params;
  const game = gameWithPolicy(slug);
  return {
    title: `${game.title} | ${languages[lang].privacyPolicy} | Lazy Gamer`,
    description: getPrivacyPolicy(slug)[lang].scope,
  };
}

export async function PrivacyPage({ params, lang }) {
  const { slug } = await params;
  const game = gameWithPolicy(slug);
  const policy = getPrivacyPolicy(slug);
  const content = policy[lang];
  const copy = languages[lang];

  return (
    <SiteFrame lang={lang} switchUrl={privacyPolicyPath(game, copy.switchLang)} reviewUrl={game.review ? reviewPath(game) : undefined}>
      <article className="shell review-page policy">
        <Link className="breadcrumb" href={privacyIndexPath(lang)}>{copy.privacyIndex}</Link>
        <header className="review-head">
          <Link className="policy-game" href={gamePath(game, lang)}>{game.title}</Link>
          <h1>{copy.privacyPolicy}</h1>
          <p className="candidate"><time dateTime={policy.updated}>{content.updatedLabel}</time></p>
          <p className="policy-scope">{content.scope}</p>
        </header>
        {content.sections.map(section => (
          <section className="evidence" key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
            <h2 id={`${section.id}-heading`}>{section.title}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.links && <ul className="policy-links">
              {section.links.map(([label, url]) => <li key={url}><a className="inline-link" href={url}>{label}</a></li>)}
            </ul>}
          </section>
        ))}
      </article>
    </SiteFrame>
  );
}
