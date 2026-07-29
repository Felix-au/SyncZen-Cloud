import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SyncZen Cloud',
    short_name: 'SyncZen',
    description: 'Modern Cloud Hotel Check-In and Property Management System',
    start_url: '/',
    display: 'standalone',
    background_color: '#111111',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
