import type { Metadata } from 'next';
import './globals.css';
import { RawiyaProvider } from '@/context/RawiyaContext';

export const metadata: Metadata = {
  title: 'Rawiya | راوية — Authentic Egyptian Gastronomy • Categories & Products',
  description: 'Rawiya Authentic Egyptian Luxury Gastronomy • Heirloom dishes, curated menu categories, products, and ETA E-Receipt compliance',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" className="h-full antialiased light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('rawiya-theme');
                  if (saved === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-stone-900 selection:text-white dark:selection:bg-stone-100 dark:selection:text-stone-950 font-sans">
        <RawiyaProvider>
          {children}
        </RawiyaProvider>
      </body>
    </html>
  );
}
