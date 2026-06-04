import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Equity Split Calculator — Fair Co-Founder Equity in Minutes',
  description: 'Calculate fair equity splits for startup co-founders. Weigh contributions, risk, time commitment, and expertise to generate equity recommendations with legal templates.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bda9d55c-b882-4862-bfc3-d79ba44c34e8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
