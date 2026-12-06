import { HomePage } from '../../components/game-pages';
import { games, languages } from '../../lib/site.mjs';

export const metadata = {
  title: 'Lazy Gamer | Mobile Games',
  description: languages.en.siteDescription,
};

export default function Page() {
  return <HomePage games={games} lang="en" />;
}
