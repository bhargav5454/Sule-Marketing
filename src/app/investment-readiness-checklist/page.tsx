import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: 'Free investment readiness checklist',
};

export default function Page(props: any) {
  return <ClientPage {...props} />;
}
