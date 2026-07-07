import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: 'Book a free consultation - SuLe Hub',
};

export default function Page(props: any) {
  return <ClientPage {...props} />;
}
