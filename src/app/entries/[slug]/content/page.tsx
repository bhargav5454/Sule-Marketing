import { Metadata } from 'next';
import ClientPage from './page.client';

export const metadata: Metadata = {
  title: '${formatTitle((entrySlug as string) || ',
};

export default function Page(props: any) {
  return <ClientPage {...props} />;
}
