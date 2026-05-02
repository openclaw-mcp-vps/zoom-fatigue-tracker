import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zoom Fatigue Tracker — Track meeting fatigue across your team',
  description: 'Monitor calendar data to track meeting load and suggest fatigue interventions for remote teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c02b1fd4-96a1-4857-82c1-e9268c0d25fa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
