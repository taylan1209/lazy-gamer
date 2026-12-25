import Link from 'next/link';
import { assetPath, gamePath, reviewPath } from '../lib/site.mjs';
import { getPrivacyPolicy, privacyPolicyPath } from '../lib/privacy-policies.mjs';
import { SiteFrame } from './site-frame';

function Recording({ recording }) {
  const url = assetPath(recording.url);
  return (
    <>
      <p>{recording.device} · {recording.os} · Build {recording.build}</p>
      {recording.url.startsWith('/') && !recording.url.startsWith('//') && <video controls preload="metadata" src={url} aria-label="App walkthrough" />}
      <p><a className="inline-link" href={url}>Open the screen recording</a></p>
    </>
  );
}

export function ReviewPage({ game }) {
  const review = game.review;
  const access = review.accessSteps.length > 0 && review.accessRequirements;
  const sections = [
    ['recording', 'Physical-device screen recording', review.recording ? <Recording recording={review.recording} /> : <p>A recording of the submitted build on a supported physical device is pending.</p>],
    ['purpose', 'Purpose and target audience', <p>{review.purposeAndAudience}</p>],
    ['access', 'Setup and main features', access ? <>
      <ol>{review.accessSteps.map(step => <li key={step}>{step}</li>)}</ol>
      <p>{review.accessRequirements}</p>
    </> : <p>The walkthrough and setup requirements are pending confirmation.</p>],
    ['services', 'External services and tools', <p>{review.services}</p>],
    ['regions', 'Regional differences', <p>{review.regions}</p>],
    ['rights', 'Authorizations and content rights', <p>{review.rights}</p>],
  ];

  return (
    <SiteFrame lang="en" current="review" reviewUrl={reviewPath(game)}>
      <article className="shell review-page">
        <Link className="breadcrumb" href={gamePath(game)}>{game.title}</Link>
        <header className="review-head">
          <p className="eyebrow"><span />Apple App Store · Guideline 2.1</p>
          <h1>App Review</h1>
          <p className="review-game">{game.title} <span>{game.platform}</span></p>
          {review.candidate && <p className="candidate">Review candidate {review.candidate}{review.bundleId ? ` · ${review.bundleId}` : ''}</p>}
          {getPrivacyPolicy(game.slug) && <p className="review-policy-link"><Link className="inline-link" href={privacyPolicyPath(game, 'en')}>Privacy Policy</Link></p>}
          {!review.recording && <p className="pending-note"><strong>Physical-device recording pending.</strong> The gameplay details below describe the review candidate.</p>}
        </header>
        <div className="review-layout">
          <nav className="review-nav" aria-label="On this page">
            {sections.map(([id, heading]) => <a key={id} href={`#${id}`}>{heading}</a>)}
          </nav>
          <div className="evidence-list">
            {sections.map(([id, heading, content]) => (
              <section className="evidence" id={id} aria-labelledby={`${id}-heading`} key={id}>
                <h2 id={`${id}-heading`}>{heading}</h2>
                {content}
              </section>
            ))}
          </div>
        </div>
      </article>
    </SiteFrame>
  );
}
