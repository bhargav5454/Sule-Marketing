import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: 'Free IP Audit Checklist',
};

export default function Page() {
  return <ClientPage />;
}
