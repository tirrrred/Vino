import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vino — Finn gode viner i din butikk',
  description:
    'Se hvilke viner som er på lager i din Vinmonopolet-butikk, og sammenlign priser med Oslo Airport Tax Free.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-zinc-900">
        <nav className="border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
          <a href="/" className="text-lg font-bold text-rose-700 dark:text-rose-400">
            🍷 Vino
          </a>
        </nav>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  )
}
