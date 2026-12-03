import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SampleGuard — Creator Scoring',
  description: 'Score TikTok Shop creators on how likely they are to post, before you send samples.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-950 text-white min-h-screen antialiased`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
