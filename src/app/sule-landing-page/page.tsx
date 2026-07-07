import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: 'Sule - Online Legal Services | Expert Lawyers at Your Fingertips',
};

export default function Page(props: any) {
  return <ClientPage {...props} />;
}
