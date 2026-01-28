import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { HeroTracker } from '@/components/HeroTracker';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SyncLang } from '@/components/SyncLang';
import { ThemeProvider } from '@/components/ThemeProvider';
import Link from 'next/link';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-sans' });
const outfit = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'TaxHero - Zero to Hero Tax Training',
  description: 'Gamified IRS VITA/TCE training application',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-background text-foreground min-h-screen flex flex-col transition-colors duration-300`}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
        <SyncLang />
        {/* Floating Header */}
        <header className="sticky top-2 sm:top-4 z-50 px-3 sm:px-4 mb-4 sm:mb-8">
          <div className="glass max-w-5xl mx-auto rounded-xl sm:rounded-2xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2 sm:gap-4 shadow-xl shadow-blue-900/5 dark:shadow-blue-900/20 ring-1 ring-black/5 dark:ring-slate-700/50">
            <Link href="/" className="flex items-center gap-1.5 sm:gap-2 px-1 sm:px-2 group shrink-0">
              <div className="bg-blue-600 dark:bg-blue-500 text-white font-bold p-1 sm:p-1.5 rounded-lg transform group-hover:rotate-6 transition-transform text-sm sm:text-base">TH</div>
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-gray-900 dark:text-white">TaxHero</span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-4 flex-wrap sm:flex-nowrap min-w-0 shrink">
               <Link href="/publication-4012/guide" className="text-sm font-medium text-muted-foreground hover:text-foreground px-2 py-1.5 rounded-lg hover:bg-muted transition-colors shrink-0">
                4012 Guide
              </Link>
               <HeroTracker />
               <LanguageToggle />
               <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-3 sm:px-4 flex-1 animate-in fade-in slide-in-from-bottom-4 duration-700 w-full min-w-0">
          {children}
        </main>
        
        <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
