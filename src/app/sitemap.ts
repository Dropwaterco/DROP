import { MetadataRoute } from 'next';
import { SITE_URL } from '@/shared/seo/site';
import { PRODUCTS } from '@/lib/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  
  const staticRoutes = [
    { url: `${baseUrl}`, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/story`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/sustainability`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/for-business`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly' as const, priority: 0.3 },
  ];

  const productRoutes = PRODUCTS.map(({ slug }) => ({
    url: `${baseUrl}/products/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const blogRoutes = [
    { url: `${baseUrl}/blog/why-aluminium-cans-alternative-to-plastic`, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${baseUrl}/blog/what-is-functional-water`, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${baseUrl}/blog/what-is-clove-water`, changeFrequency: 'monthly' as const, priority: 0.6 },
  ];

  const allRoutes = [...staticRoutes, ...productRoutes, ...blogRoutes];

  return allRoutes.map(route => ({
    url: route.url,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
