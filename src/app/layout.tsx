import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Salento Dream | Erasmus+ VET & Staff Mobility Hub',
  description:
    'Salento Dream connects European sending institutions with verified local enterprises, dynamic secondary schools, and authentic cultural immersion in Southern Apulia (Casarano & Gallipoli).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="bg-salento-sand text-slate-800 font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
