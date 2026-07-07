import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: '${formatTitle((entrySlug as string) || ',
};



export function generateStaticParams() {
  return [
    { slug: 'assets-under-management' },
    { slug: 'asset-deal' },
    { slug: 'articles-of-association' },
    { slug: 'arms-length-transaction' },
    { slug: 'anti-dilution' },
    { slug: 'angel-investor' },
    { slug: 'advance-subscription-agreement' },
    { slug: 'accredited-investor' },
    { slug: 'accelerator' },
    { slug: 'articles-of-association-2' },
    { slug: 'anti-dilution-2' },
    { slug: 'advance-subscription-agreement-2' },
    { slug: 'acceleration-clause' },
    { slug: 'business-model-canvas' },
    { slug: 'burn-rate' },
    { slug: 'bridge-loan' },
    { slug: 'boot-strapped' },
    { slug: 'board-of-directors' },
    { slug: 'blind-pool' },
    { slug: 'bear-hug' },
    { slug: 'board-of-directors-2' },
    { slug: 'crossover-investors' },
    { slug: 'convertible-loan-note' },
    { slug: 'due-diligence' },
    { slug: 'exit' },
    { slug: 'key-man-clause' },
    { slug: 'liquidation-preference' },
    { slug: 'option-pool' },
    { slug: 'paas' },
    { slug: 'synergies' },
    { slug: 'vulture-fund' },
    { slug: 'weighted-average' }
  ];
}

export default function Page() {
  return <ClientPage />;
}
