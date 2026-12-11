import { siteConfig } from '@/constants/utsavya';

export default function sitemap() {
  const baseUrl = siteConfig.siteUrl;
  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/catalogue', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/packages', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/enquire', priority: 0.9, changeFrequency: 'monthly' },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
