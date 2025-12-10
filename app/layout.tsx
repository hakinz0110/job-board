import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Job Board',
  description: 'Find your dream job by Hakinz_Tech',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
