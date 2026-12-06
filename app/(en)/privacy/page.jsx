import { PrivacyPage } from '../../../components/privacy-page';
import { featured } from '../../../lib/site.mjs';

export const metadata = {
  title: 'Privacy Policy | Rail Balance 3D Game | Lazy Gamer',
  description: 'Privacy policy for Rail Balance 3D Game on iPhone and iPad.',
};

export default function Page() {
  return <PrivacyPage game={featured} lang="en" />;
}
