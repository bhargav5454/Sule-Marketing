import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: '${formatTitle((useCase as string) || ',
};


export function generateStaticParams() {
  return [
    { slug: 'startup' },
    { slug: 'enterprise' },
    { slug: 'law-firm' },
    { slug: 'partnership-setup' },
    { slug: 'contract-reviews' },
    { slug: 'employment-law' }
  ];
}

export default function Page() {
  return <ClientPage />;
}
