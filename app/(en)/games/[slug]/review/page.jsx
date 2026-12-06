import { notFound } from 'next/navigation';
import { ReviewPage } from '../../../../../components/review-page';
import { gameForSlug, gameParams } from '../../../../../lib/site.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return gameParams(true);
}

async function findReviewedGame(params) {
  const { slug } = await params;
  const game = gameForSlug(slug);
  if (!game?.review) notFound();
  return game;
}

export async function generateMetadata({ params }) {
  const game = await findReviewedGame(params);
  return {
    title: `App Review | ${game.title} | Lazy Gamer`,
    description: `App Store App Review information for ${game.title}.`,
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }) {
  return <ReviewPage game={await findReviewedGame(params)} />;
}
