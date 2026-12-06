import { PrivacyPage } from '../../../components/privacy-page';
import { featured } from '../../../lib/site.mjs';

export const metadata = {
  title: 'Gizlilik Politikası | Rail Balance 3D Game | Lazy Gamer',
  description: 'Rail Balance 3D Game’in iPhone ve iPad sürümü için gizlilik politikası.',
};

export default function Page() {
  return <PrivacyPage game={featured} lang="tr" />;
}
