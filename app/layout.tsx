import type { Metadata } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import './globals.css';

export const metadata: Metadata = { title: 'Mon chatbot' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
