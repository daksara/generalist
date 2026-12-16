import './globals.css';
import { Fraunces, Inter } from 'next/font/google';
const display = Fraunces({ subsets: ['latin'], variable: '--display' });
const sans = Inter({ subsets: ['latin'], variable: '--sans' });
export const metadata = { title: 'Jalur Generalist', description: 'Persiapan kerja AI training, Indonesia dan English' };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0a0a0b' };
export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
