import type { Metadata } from 'next';
import BitsClient from '@/components/bits-client';

export const metadata: Metadata = {
  title: 'bits',
  description: 'short logs and life reflections by parthesh purohit.',
  alternates: { canonical: 'https://parthesh.in/bits' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'parthesh purohit',
    title: 'bits | parthesh purohit',
    description: 'short logs and life reflections by parthesh purohit.',
    url: 'https://parthesh.in/bits',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'bits | parthesh purohit',
    description: 'short logs and life reflections by parthesh purohit.',
    creator: '@parthesh28',
  },
};

export default function BitsPage() {
  return <BitsClient />;
}