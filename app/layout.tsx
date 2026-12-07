import type { Metadata, Viewport } from 'next';
import './globals.css';
import { MotionProvider } from '@/src/components/MotionProvider';
import {
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_SITE_DESCRIPTION,
  DEFAULT_SITE_NAME,
  DEFAULT_SITE_TITLE,
  getSiteBaseUrl,
} from '@/src/lib/seo';

const siteUrl = getSiteBaseUrl();
const ogImageUrl = `${siteUrl}${DEFAULT_OG_IMAGE_PATH}`;

export const viewport: Viewport = {
  themeColor: '#dc2626',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  applicationName: DEFAULT_SITE_NAME,
  keywords: [
    '10 Minute School All Courses',
    '10 Minute School courses',
    '10ms All Courses',
    '10msallcourses',
    '10msallcourses.com',
    '10 Minute School online batch',
    '10 Minute School discount',
    '10ms promo code',
    'HSC 27 online batch',
    'HSC 28 online batch',
    'SSC 27 online batch',
    'SSC 28 online batch',
    'SSC 29 class 9',
    'Class 6 online batch 10 Minute School',
    'Class 7 online batch 10 Minute School',
    'Class 8 online batch 10 Minute School',
    '10 Minute School admission course',
    'Spoken English 10 Minute School',
    'IELTS Complete 10 Minute School',
    '10 Minute School skills course',
    '10ms free course',
    '10ms book store',
    'টেন মিনিট স্কুল কোর্স',
    '১০ মিনিট স্কুল সকল কোর্স',
    '১০ মিনিট স্কুল অনলাইন ব্যাচ',
    '১০ মিনিট স্কুল কোর্স ডিসকাউন্ট',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  metadataBase: new URL(siteUrl),
  title: DEFAULT_SITE_TITLE,
  description: DEFAULT_SITE_DESCRIPTION,
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: '/icon-96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.ico', type: 'image/x-icon', sizes: '48x48 32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: DEFAULT_SITE_TITLE,
    description: DEFAULT_SITE_DESCRIPTION,
    url: siteUrl,
    type: 'website',
    locale: 'bn_BD',
    siteName: DEFAULT_SITE_NAME,
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: `${DEFAULT_SITE_TITLE} — 10 Minute School Courses`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_SITE_TITLE,
    description: DEFAULT_SITE_DESCRIPTION,
    images: [
      {
        url: ogImageUrl,
        alt: `${DEFAULT_SITE_TITLE} — 10 Minute School Courses`,
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400..700&text=%E0%A7%A6%E0%A7%A7%E0%A7%A8%E0%A7%A9%E0%A7%AA%E0%A7%AB%E0%A7%AC%E0%A7%AD%E0%A7%AE%E0%A7%AF&display=swap"
        />
        <link rel="preconnect" href="https://ik.imagekit.io" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://ik.imagekit.io" />
        <link rel="preconnect" href="https://cdn.10minuteschool.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.10minuteschool.com" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var clean=function(root){if(!root||!root.querySelectorAll)return;if(root.hasAttribute&&root.hasAttribute('fdprocessedid'))root.removeAttribute('fdprocessedid');var els=root.querySelectorAll('[fdprocessedid]');for(var i=0;i<els.length;i++)els[i].removeAttribute('fdprocessedid');};window.__cleanFdAttrs=function(){clean(document.documentElement);};clean(document);if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',function(){clean(document.documentElement);},{once:true});}var obs=new MutationObserver(function(muts){for(var i=0;i<muts.length;i++){var m=muts[i];if(m.type==='attributes'){var t=m.target;if(t&&t.removeAttribute&&t.hasAttribute&&t.hasAttribute('fdprocessedid'))t.removeAttribute('fdprocessedid');}else if(m.addedNodes&&m.addedNodes.length){for(var j=0;j<m.addedNodes.length;j++)clean(m.addedNodes[j]);}}});obs.observe(document.documentElement,{attributes:true,attributeFilter:['fdprocessedid'],childList:true,subtree:true});var stop=function(){try{clean(document.documentElement);obs.disconnect();}catch(e){}};window.__stopFdAttrGuard=stop;setTimeout(stop,60000);}catch(e){}})();`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased min-h-screen selection:bg-red-500 selection:text-white"
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
