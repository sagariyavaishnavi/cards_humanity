// @ts-nocheck
import { Metadata } from 'next';
import HomeContent from '@/components/HomeContent';

export const metadata: Metadata = {
  title: 'Cards Against Humanity | Official Store',
  description: 'A party game for horrible people. Rebuilt with Next.js, Payload CMS and Medusa.js.',
  openGraph: {
    title: 'Cards Against Humanity | Official Store',
    description: 'A party game for horrible people.',
    images: ['/og-image.jpg'], // Should be present in public folder
  },
};

export default function HomePage() {
  return <HomeContent />;
}
