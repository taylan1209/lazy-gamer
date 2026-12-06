import { HomePage } from '../../components/game-pages';
import { games, languages } from '../../lib/site.mjs';

export const metadata = {
  title: 'Lazy Gamer | Mobil Oyunlar',
  description: languages.tr.siteDescription,
};

export default function Page() {
  return <HomePage games={games} lang="tr" />;
}
