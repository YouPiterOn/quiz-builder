import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import NextLink from 'next/link';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Quiz Builder',
  description: 'Create, manage, and share quizzes quickly.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="border-b border-border bg-surface/95 backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
            <NextLink
              href="/"
              className="text-lg font-semibold text-foreground"
            >
              Quiz Builder
            </NextLink>
            <nav className="flex items-center gap-2">
              <NextLink
                href="/create"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                Create
              </NextLink>
              <NextLink
                href="/quizzes"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                Quizzes
              </NextLink>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
