import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { HeroTracker } from '@/components/HeroTracker';
import { LanguageToggle } from '@/components/LanguageToggle';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'TaxHero - Zero to Hero Tax Training',
  description: 'Gamified IRS VITA/TCE training application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-gray-50 min-h-screen pb-20`}>
        {/* Floating Header */}
        <header className="sticky top-4 z-50 px-4 mb-8">
          <div className="glass max-w-5xl mx-auto rounded-2xl p-3 flex items-center justify-between shadow-xl shadow-blue-900/5 ring-1 ring-black/5">
            <Link href="/" className="flex items-center gap-2 px-2 group">
              <div className="bg-blue-600 text-white font-bold p-1.5 rounded-lg transform group-hover:rotate-6 transition-transform">TH</div>
              <span className="font-display font-bold text-xl tracking-tight text-gray-900">TaxHero</span>
            </Link>

            <div className="flex items-center gap-4">
               <HeroTracker />
               <LanguageToggle />
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </main>
      </body>
    </html>
  );
}
