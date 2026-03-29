// file: lib/utils/seo.ts
import type { Metadata } from 'next';
import { absoluteUrl } from './helpers';

interface SEOParams {
  title: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  titleSuffix?: string;
}

export function generateMetadata({
  title,
  description = "J&K's #1 platform for government jobs, university admissions, entrance exams, scholarships & career guidance.",
  image = '/og-image.png',
  url = '/',
  type = 'website',
  noIndex = false,
  titleSuffix = '| JK Career Hub',
}: SEOParams): Metadata {
  const fullTitle = titleSuffix ? `${title} ${titleSuffix}` : title;
  const fullUrl = absoluteUrl(url);
  const fullImage = image.startsWith('http') ? image : absoluteUrl(image);

  return {
    title: fullTitle,
    description,
    robots: noIndex ? 'noindex, nofollow' : 'index, follow',
    openGraph: {
      title: fullTitle,
      description,
      url: fullUrl,
      siteName: 'JK Career Hub',
      images: [{ url: fullImage, width: 1200, height: 630 }],
      type,
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [fullImage],
    },
    alternates: {
      canonical: fullUrl,
    },
  };
}

export function generateJobPostingJsonLd(post: {
  title: string;
  description: string;
  organization?: { name: string; logo_url?: string | null };
  salary_range?: string | null;
  last_date?: string | null;
  published_at?: string | null;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: post.title,
    description: post.description,
    hiringOrganization: post.organization
      ? {
          '@type': 'Organization',
          name: post.organization.name,
          logo: post.organization.logo_url || undefined,
        }
      : undefined,
    baseSalary: post.salary_range
      ? {
          '@type': 'MonetaryAmount',
          currency: 'INR',
          value: { '@type': 'QuantitativeValue', value: post.salary_range },
        }
      : undefined,
    validThrough: post.last_date || undefined,
    datePosted: post.published_at || undefined,
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Jammu and Kashmir',
        addressCountry: 'IN',
      },
    },
    url: absoluteUrl(`/jobs/${post.slug}`),
  };
}
