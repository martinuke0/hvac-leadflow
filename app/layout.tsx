import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HVAC LeadFlow',
  description: 'Lead management for HVAC contractors in high-demand markets',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
