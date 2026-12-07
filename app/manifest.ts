import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '10 Minute School All Courses',
    short_name: '10ms All Courses',
    description:
      '10 Minute School All Courses — HSC, SSC, Class 6–10 online batches, university admission, Spoken English, IELTS and skills courses with instant discount.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#dc2626',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
