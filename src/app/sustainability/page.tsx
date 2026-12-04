import SustainabilityClient from './SustainabilityClient';

export const metadata = {
  title: { absolute: 'Sustainability | Rawous. No Plastic. No Bullsh*t.' },
  description: 'Learn why Rawous. uses recyclable aluminium cans to create a more sustainable alternative to single-use plastic water bottles.',
  alternates: {
    canonical: '/sustainability',
  },
  openGraph: {
    title: 'Sustainability | Rawous. No Plastic. No Bullsh*t.',
    description: 'Learn why Rawous. uses recyclable aluminium cans to create a more sustainable alternative to single-use plastic water bottles.',
    siteName: 'Rawous.',
    locale: 'en_IN',
    url: 'https://www.rawous.com/sustainability',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sustainability | Rawous. No Plastic. No Bullsh*t.',
    description: 'Learn why Rawous. uses recyclable aluminium cans to create a more sustainable alternative to single-use plastic water bottles.',
  },
};

export default function SustainabilityPage() {
  return <SustainabilityClient />;
}
