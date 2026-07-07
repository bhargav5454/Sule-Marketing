import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: '${post.title} | SuLe Hub News',
};

export default function Page(props: any) {
  return <ClientPage {...props} />;
}
