import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Menufy — Digital menus for restaurants & cafés',
    template: '%s | Menufy',
  },
  description: 'Create beautiful digital menus for your restaurant or café. Share with a QR code. Update in real time. Available in 6 languages.',
  keywords: ['digital menu', 'restaurant menu', 'QR code menu', 'café menu', 'online menu'],
  openGraph: {
    type: 'website',
    siteName: 'Menufy',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
