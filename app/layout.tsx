import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Belonging Map – University of Waterloo PSYCH 253 Group Project Proof of Concept',
  description: 'Proof-of-concept belonging map with micro-challenges and OpenStreetMap.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
