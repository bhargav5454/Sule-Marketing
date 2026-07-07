import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: 'SuLe Hub - Legal Support for Startups and Growing Businesses',
};

export default function Page(props: any) {
  return <ClientPage {...props} />;
}
