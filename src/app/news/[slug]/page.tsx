import { Metadata } from 'next';
import ClientPage from './page.client';
import { newsPosts } from '@/data/newsData';

export const metadata: Metadata = {
  title: 'SuLe Hub',
};

export function generateStaticParams() {
  return newsPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function Page() {
  return <ClientPage />;
}
