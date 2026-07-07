import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: 'Thank You | Investment Readiness Checklist',
};

export default function Page(props: any) {
  return <ClientPage {...props} />;
}
