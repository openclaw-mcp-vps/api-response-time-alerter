import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Response Time Alerter — Get alerts when API response times spike',
  description: 'Monitor API endpoints from multiple global locations. Get instant alerts when performance degrades. Track SLA compliance effortlessly.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a168eca0-5649-4f75-aa8c-7991c8180a31"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
