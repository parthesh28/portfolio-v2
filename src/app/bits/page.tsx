import type { Metadata } from 'next';
import BitsClient from '@/components/bits-client';

export const metadata: Metadata = {
  title: 'bits',
  description: 'bits & logs',
  alternates: { canonical: 'https://parthesh.in/bits' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'parthesh purohit',
    title: 'bits | parthesh purohit',
    description: 'bits & logs',
    url: 'https://parthesh.in/bits',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'bits | parthesh purohit',
    description: 'bits & logs',
    creator: '@parthesh28',
  },
};

export default function BitsPage() {
  return <BitsClient />;
}