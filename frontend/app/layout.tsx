import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Astro Dashboard',
  description: 'Modern astrology user panel dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

