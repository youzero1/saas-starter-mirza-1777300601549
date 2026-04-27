import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Job Listings SaaS',
  description: 'Find and post job listings across all categories',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
