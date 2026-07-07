import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: 'Lawyer Services Reimagined - Online Legal Expertise | SuLe Hub',
};

export default function Page(props: any) {
  return <ClientPage {...props} />;
}
