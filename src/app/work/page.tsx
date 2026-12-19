import type { Metadata } from 'next';
import WorkClient from '@/components/work-client';

export const metadata: Metadata = {
  title: 'work',
  description: 'proof of work and record of software engineering projects, systems engineering, and anthropic certifications by parthesh purohit.',
  alternates: { canonical: 'https://parthesh.in/work' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'parthesh purohit',
    title: 'work | parthesh purohit',
    description: 'proof of work and record of software engineering projects, systems engineering, and anthropic certifications by parthesh purohit.',
    url: 'https://parthesh.in/work',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'work | parthesh purohit',
    description: 'proof of work and record of software engineering projects, systems engineering, and anthropic certifications by parthesh purohit.',
    creator: '@parthesh28',
  },
};

export default function WorkPage() {
  return <WorkClient />;
}