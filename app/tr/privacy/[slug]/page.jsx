import { PrivacyPage, privacyMetadata, privacyParams } from '../../../../components/privacy-page';

export const dynamicParams = false;
export const generateStaticParams = privacyParams;

export function generateMetadata({ params }) {
  return privacyMetadata(params, 'tr');
}

export default function Page({ params }) {
  return <PrivacyPage params={params} lang="tr" />;
}
