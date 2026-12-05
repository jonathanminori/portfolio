import type { MetadataRoute } from 'next'

const BASE_URL = 'https://www.mino.xyz'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1
    },
    {
      url: `${BASE_URL}/archive`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7
    },
    {
      url: `${BASE_URL}/archive/2024`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.6
    },
    {
      url: `${BASE_URL}/archive/owner`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.5
    },
    {
      url: `${BASE_URL}/archive/outtakes`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.5
    }
  ]
}
