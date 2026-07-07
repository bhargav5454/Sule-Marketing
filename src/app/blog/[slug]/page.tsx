import { Metadata } from 'next';
import ClientPage from './page.client';
import { blogPosts } from '@/data/blogData';

export const metadata: Metadata = {
  title: 'SuLe Hub',
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function Page() {
  return <ClientPage />;
}
