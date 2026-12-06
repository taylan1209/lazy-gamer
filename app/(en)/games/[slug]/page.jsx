import { notFound } from 'next/navigation';
import { GamePage } from '../../../../components/game-pages';
import { gameForSlug, gameParams } from '../../../../lib/site.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return gameParams();
}

async function findGame(params) {
  const { slug } = await params;
  const game = gameForSlug(slug);
  if (!game) notFound();
  return game;
}

export async function generateMetadata({ params }) {
  const game = await findGame(params);
  return { title: `${game.title} | Lazy Gamer`, description: game.summary.en };
}

export default async function Page({ params }) {
  return <GamePage game={await findGame(params)} lang="en" />;
}
