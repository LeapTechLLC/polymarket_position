import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Polymarket Position Monitor', description: 'Read-only, non-custodial Polymarket positions dashboard.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
