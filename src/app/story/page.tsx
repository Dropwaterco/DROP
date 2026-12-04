import StoryClient from './StoryClient';

export const metadata = {
  title: { absolute: 'Our Story: Canned Water in India | Rawous.' },
  description: 'Meet Rawous, an Indian canned water brand. Discover the story behind our still and functional water range and our choice of recyclable aluminium packaging.',
  alternates: {
    canonical: '/story',
  },
  openGraph: {
    title: 'Our Story: Canned Water in India | Rawous.',
    description: 'Meet Rawous, an Indian canned water brand. Discover the story behind our still and functional water range and our choice of recyclable aluminium packaging.',
    siteName: 'Rawous.',
    locale: 'en_IN',
    url: 'https://www.rawous.com/story',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Story: Canned Water in India | Rawous.',
    description: 'Meet Rawous, an Indian canned water brand. Discover the story behind our still and functional water range and our choice of recyclable aluminium packaging.',
  },
};

export default function StoryPage() {
  return (
    <main className="bg-[#F8F9FA] min-h-screen text-[#1A1A1A] overflow-x-hidden antialiased font-sans">
      <StoryClient />
    </main>
  );
}
