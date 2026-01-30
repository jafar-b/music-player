import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { MusicPlayer } from '@/components/MusicPlayer';
import Providers from '../lib/provider'; 
import Header from '@/components/Header';
import { ThemeProvider } from '@/lib/theme-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Music App',
  description: 'A modern music streaming app built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >

      <body className={inter.className}>
        <Providers>
          <div className="flex flex-col h-screen">
            <Header /> 
            <main className="flex-grow overflow-y-auto mb-24"> 
              {children}
            </main>
            <MusicPlayer />
          </div>
        </Providers>
      </body>
  </ThemeProvider>
    </html>
  );
}
