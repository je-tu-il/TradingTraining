import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Time Travel Investing — Simulateur de Trading Historique',
  description: 'Voyagez dans le temps et testez vos compétences d\'investissement sur des données historiques réelles. Êtes-vous meilleur que Warren Buffett ?',
  keywords: ['trading', 'investissement', 'simulation', 'bourse', 'backtesting', 'formation'],
  openGraph: {
    title: 'Time Travel Investing Simulator',
    description: 'Testez vos compétences de trader dans le passé',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="font-sans bg-terminal-bg text-terminal-text antialiased">
        {children}
      </body>
    </html>
  )
}
