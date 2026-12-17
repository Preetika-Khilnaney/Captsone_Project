import type { Metadata } from 'next';
import './globals.css';
import TopNav from '@/components/TopNav';
import styles from './layout.module.css';

export const metadata: Metadata = {
  title: 'Operations Center - Track 1',
  description: 'Video Surveillance & Analytics Pipeline Dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
        />
      </head>
      <body className={styles.container}>
        <div className={styles.shell}>
          <TopNav />
          <main className={styles.mainContent}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
