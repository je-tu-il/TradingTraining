import type { Metadata } from 'next';
import { Fira_Sans, Fira_Code, Playfair_Display } from 'next/font/google';
import MotionProvider from '@/components/MotionProvider';
import './globals.css';

const firaSans = Fira_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-fira-sans',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fira-code',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Time Travel Investing — Simulateur de Trading Historique',
  description:
    "Voyagez dans le temps et testez vos compétences d'investissement sur des données historiques réelles. Êtes-vous meilleur que Warren Buffett ?",
  keywords: ['trading', 'investissement', 'simulation', 'bourse', 'backtesting', 'formation'],
  openGraph: {
    title: 'Time Travel Investing Simulator',
    description: 'Testez vos compétences de trader dans le passé',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${firaSans.variable} ${firaCode.variable} ${playfairDisplay.variable} dark`}
    >
      <body className="font-sans bg-[var(--color-background)] text-[var(--color-foreground)] antialiased selection:bg-[var(--color-accent)] selection:text-[var(--color-on-accent)]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
