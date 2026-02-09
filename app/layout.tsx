import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FitFocus',
  description: 'Seu app de treino pessoal com calendário, exercícios e histórico.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="theme-color" content="#8738ff" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>{children}</body>
    </html>
  )
}
