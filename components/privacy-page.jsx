import Link from 'next/link';
import { gamePath, languages } from '../lib/site.mjs';
import { SiteFrame } from './site-frame';

export function PrivacyPage({ game, lang }) {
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
  return (
    <SiteFrame lang={lang} switchUrl={`${languages[copy.switchLang].home}privacy/`}>
      <article className="shell review-page policy">
        <Link className="breadcrumb" href={gamePath(game, lang)}>{game.title}</Link>
        <header className="review-head"><h1>{heading}</h1><p className="candidate">{game.title}</p></header>
        {sections.map(([title, body]) => <section className="evidence" key={title}><h2>{title}</h2><p>{body}</p></section>)}
      </article>
    </SiteFrame>
  );
}
